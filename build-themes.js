const fs = require('node:fs');
const less = require('less');

async function build() {
    for (const color of ['blue', 'green', 'navy', 'red']) {
        const filename = 'less/daux-' + color + '.less';
        const source = fs.readFileSync(filename, 'utf8');
        const result = await less.render(source, {
            filename,
            math: 'always',
            globalVars: { 'light-text': '@light', 'short-title': 'Munee' }
        });
        fs.writeFileSync('css/daux-' + color + '.css', result.css);
    }
}

if (process.argv.includes('--watch')) {
    let timer;
    fs.watch('less', { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => build().catch(console.error), 100);
    });
}

build().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
