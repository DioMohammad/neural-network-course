"""Bundle the rendered course into one offline HTML file."""
from pathlib import Path
from base64 import b64encode
import re
import sys
ROOT=Path(__file__).resolve().parents[1]
def uri(path, mime):
    return 'data:'+mime+';base64,'+b64encode(path.read_bytes()).decode('ascii')
html=(ROOT/'index.html').read_text()
css=(ROOT/'assets/style.css').read_text()
def font_data(m):
    path=ROOT/'assets'/m.group(1)
    return 'url('+uri(path,'font/otf' if path.suffix=='.otf' else 'font/ttf')+')'
css=re.sub(r'url\((fonts/[^)]+)\)',font_data,css)
licenses='\n\n'.join(p.read_text() for p in (ROOT/'assets/fonts').glob('*LICENSE.txt'))
# Preserve font license texts in the bundled artifact.
html=html.replace('<link rel="stylesheet" href="assets/style.css">','<!-- Embedded font license texts:\n'+licenses.replace('--','—')+'\n--><style>'+css+'</style>')
js=(ROOT/'assets/course.js').read_text()
html=html.replace('<script src="assets/course.js" defer></script>','')
html=html.replace('</body>','<script>'+js.replace('</script','<\\/script')+'</script>\n</body>')
html=re.sub(r'src="(assets/figures/[^"]+)"',lambda m:'src="'+uri(ROOT/m.group(1),'image/png')+'"',html)
html=html.replace('href="labs/README.md" class="lab-download">Python lab files ↗','href="'+uri(ROOT/'labs/course_labs.py','text/x-python')+'" download="course_labs.py" class="lab-download">Download Python labs ↓')
dest=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT.parent/'Neural_Networks_Course_CH0-CH8.html'
dest.write_text(html)
print(dest, dest.stat().st_size)
