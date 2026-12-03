import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
pdfmetrics.registerFont(TTFont('CV','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('CVBold','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
data=json.loads(Path('src/cv/data.json').read_text(encoding='utf-8'))
out=Path('dist/cv');out.mkdir(parents=True,exist_ok=True)
styles={k:ParagraphStyle(k,fontName='CVBold' if k in ('name','head') else 'CV',fontSize=s,leading=l,textColor=HexColor(c),spaceAfter=a) for k,s,l,c,a in [('body',9.3,12.8,'#202830',3),('name',22,27,'#152c3b',3),('sub',10,14,'#344b59',4),('head',11,15,'#152c3b',4),('cert',9,12,'#202830',1)]}
for lang,cv in data['languages'].items():
 story=[]
 def p(t,style='body',raw=False):story.append(Paragraph(t if raw else escape(t),styles[style]))
 p("Og'abek Sobirjonov",'name');p(cv['headline'],'sub')
 p('<link href="https://cybrg4ever.github.io/">cybrg4ever.github.io</link> | <link href="https://github.com/cybrg4ever">GitHub: cybrg4ever</link> | <link href="https://www.linkedin.com/in/ogabek-sobirjonov">LinkedIn: ogabek-sobirjonov</link>',raw=True)
 for heading,items in cv['sections']+[[cv['certTitle'],data['certs']]]:
  story.append(Spacer(1,6));p(heading.upper(),'head')
  for item in items:p(item,'cert' if heading==cv['certTitle'] else 'body')
 pages=[0]
 def count(canvas,doc):pages[0]+=1
 SimpleDocTemplate(str(out/('CYBRG_CV_'+lang.upper()+'.pdf')),pagesize=A4,rightMargin=38,leftMargin=38,topMargin=30,bottomMargin=30,title='CYBRG CV '+lang.upper(),author="Og'abek Sobirjonov").build(story,onFirstPage=count,onLaterPages=count)
 if pages[0]!=1:raise RuntimeError('CV must be one page: '+lang)
