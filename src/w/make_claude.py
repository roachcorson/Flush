# the copy for the old Claude link: no shared board (weekly and leaderboards stay hidden), plus the "Flush has moved" card
s=open('/home/claude/w/index.html').read()
import re
a=re.search(r"const SB=\{url:'[^']*',key:'[^']*'\};",s).group(0);s=s.replace(a,"const SB={url:'',key:''};")
b=open('/home/claude/v110_claude.html').read();i=b.index('<div id="mvd"');j=b.rindex('</body>');ban=b[i:j]
k=s.rindex('</body>');s=s[:k]+ban+s[k:]
open('/home/claude/range/index.html','w').write(s);print('claude copy',len(s),'board' ,'anhls' in s)
