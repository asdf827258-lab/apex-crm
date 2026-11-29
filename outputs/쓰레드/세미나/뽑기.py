"""발표 자료(pptx)에서 장마다 그림을 뽑는다 — 장 하나가 그림 한 장인 자료용.
쓰는 법: python3 뽑기.py <발표자료.pptx> <장그림폴더>   → 01.png, 02.png, …"""
import io
import os
import sys

from PIL import Image
from pptx import Presentation

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for i, s in enumerate(Presentation(src).slides, 1):
    pics = [sh for sh in s.shapes if sh.shape_type == 13]
    if not pics:
        print('그림 없음:', i)
        continue
    big = max(pics, key=lambda sh: sh.width * sh.height)
    Image.open(io.BytesIO(big.image.blob)).convert('RGB').save(os.path.join(out, '%02d.png' % i))
print('뽑음 →', out)
