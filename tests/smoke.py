"""Exercise the static site in a fresh local browser. No external requests required."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(browser, base):
    page = browser.new_page()
    page.set_default_timeout(4000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
    dialog = page.locator('#terminal')
    field = page.locator('#terminal-input')
    output = page.locator('#terminal-output')
    details = page.locator('#experience details')

    def run(command):
        field.fill(command)
        field.press('Enter')
        return output.locator('.terminal-result').last.inner_text()

    for lang, theme in [('en', 'light'), ('zh', 'dark')]:
        page.emulate_media(color_scheme=theme)
        page.goto(base + '?lang=' + lang)
        assert not dialog.is_visible()
        assert page.locator('html').get_attribute('data-language') == lang
        assert page.locator('html').get_attribute('data-theme') == theme
        assert page.locator('#cv-link').get_attribute('href').endswith('-ZH.pdf' if lang == 'zh' else '-CV.pdf')
        assert details.count() == 3 and not page.locator('#experience details[open]').count()
        for summary in details.locator('summary').all():
            summary.press('Enter')
        assert page.locator('#experience details[open]').count() == 3
        label = details.first.locator('summary').inner_text()
        page.locator('#language-toggle').click()
        assert details.first.locator('summary').inner_text() != label
        assert page.locator('#experience details[open]').count() == 3
        page.locator('#language-toggle').click()
        assert page.evaluate('''() => [...document.querySelectorAll('[data-i18n]')].every(el =>
            el.textContent.trim() && el.textContent !== 'undefined') &&
            !document.querySelector('[aria-label="undefined"], [placeholder="undefined"]')''')
        for width in [320, 360, 375, 390, 768, 1440]:
            page.set_viewport_size({'width': width, 'height': 844})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (lang, width)
            assert page.locator('.language-toggle').bounding_box()['height'] <= 42, (lang, width)
            assert page.evaluate('''() => new Set([...document.querySelectorAll('.social-links a')]
                .map(el => el.offsetTop)).size === 1'''), (lang, width)
        page.set_viewport_size({'width': 390, 'height': 844})
        page.locator('#mascot').click()
        assert page.locator('#mascot-status').is_visible()
        page.keyboard.press('/')
        for command in ['help', 'whoami', 'focus', 'hint', 'cat', 'cv', 'projects', 'paper', 'experience', 'links', 'trace']:
            text = run(command)
            assert text and all(word not in text for word in ['undefined', 'Unknown command', '未知命令']), command
        assert output.locator('a[href*="A1.p4"]').count() == 1
        assert output.locator('a[href$=".pdf"]').count() == 2
        field.fill('foc')
        field.press('Tab')
        assert field.input_value() == 'focus'
        field.press('Tab')
        assert not field.evaluate('e => e === document.activeElement')
        output.locator('a[href="#trace"]').click()
        assert not dialog.is_visible()
        slider = page.locator('#trace-value')
        assert slider.is_visible()
        slider.press('End')
        assert '≈ 5.33' in page.locator('#trace-result').inner_text()
        slider.press('Home')
        assert '= 0' in page.locator('#trace-result').inner_text()

    page.goto(base + '?lang=zh&intro=1#trace')
    assert not dialog.is_visible() and page.locator('#trace-value').is_visible()
    page.locator('#language-toggle').click()
    assert 'lang=en' in page.url and page.url.endswith('#trace')
    page.goto(base + '?intro=1')
    assert dialog.is_visible()
    assert 'English' in run('lang en')
    run('theme dark')
    field.fill('draft')
    field.press('ArrowUp')
    assert field.input_value() == 'theme dark'
    field.press('ArrowDown')
    assert field.input_value() == 'draft'
    field.fill('clear')
    field.press('Enter')
    assert not output.inner_text()
    field.press('Escape')
    assert not dialog.is_visible()
    page.emulate_media(reduced_motion='reduce', color_scheme='light')
    page.goto(base + '?intro=1')
    assert not dialog.is_visible() and page.locator('html').get_attribute('data-theme') == 'dark'
    page.add_init_script('''Object.defineProperty(window, 'localStorage', {
        get() { throw new DOMException('Blocked', 'SecurityError'); }
    })''')
    page.goto(base + '?lang=en#projects')
    page.locator('#language-toggle').click()
    page.locator('#theme-toggle').click()
    assert page.locator('html').get_attribute('lang') == 'zh-CN'
    assert page.locator('html').get_attribute('data-theme') == 'dark'
    for asset in ['assets/Tianyi-Lyu-CV.pdf', 'assets/Tianyi-Lyu-CV-ZH.pdf']:
        assert page.request.get(base + asset).ok
    assert not errors, errors
    plain = browser.new_page(java_script_enabled=False)
    plain.goto(base)
    assert plain.locator('.social-links a[href$=".pdf"]').count() == 2
    assert not plain.locator('#terminal-toggle').is_visible()
    plain.locator('#experience summary').first.click()
    assert plain.locator('#experience details p').first.is_visible()
    image = plain.locator('[property="og:image"]').get_attribute('content')
    assert image == plain.locator('[name="twitter:image"]').get_attribute('content')
    assert plain.locator('[property="og:image:alt"]').get_attribute('content')
    url = urlsplit(image)
    assert url.scheme == 'https' and url.netloc == 'tianyilyu.github.io'
    size = plain.evaluate('''async path => {
        const img = new Image();
        img.src = path;
        await img.decode();
        return [img.naturalWidth, img.naturalHeight];
    }''', url.path + '?' + url.query)
    assert size == [1200, 630]
    print('Passed bilingual layouts, internship details, share card, links, terminal, gradient, preferences and fallback checks.')


if __name__ == '__main__':
    handler = partial(Handler, directory=str(Path(__file__).resolve().parents[1]))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch()
        try:
            check(browser, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()
