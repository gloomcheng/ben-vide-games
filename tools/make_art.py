#!/usr/bin/env python3
"""Draws every picture in art/ from the pixel grids below. Edit a grid, run this again.

A letter is one pixel, a dot is empty. The dark outline is added automatically.
Most faces are symmetrical, so only their left half is written down.
"""
import pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'art'
INK = '#1a1030'
COLORS = {
    'k': INK, 'w': '#ffffff', 'r': '#e8372c', 'R': '#a81c24', 'y': '#ffd326', 'Y': '#e59a00',
    'g': '#3fbf3f', 'G': '#1f7a2e', 'b': '#9a5a22', 'B': '#62340f', 't': '#f6c48a', 'o': '#ff8a1e',
    'O': '#c95e00', 'p': '#ff8fb4', 'P': '#8b47c9', 'v': '#b97cf0', 'a': '#b9c2d6', 'A': '#7d89a6',
    's': '#ffffff',
}

# Left half only; mirrored.
HALVES = {
    'monkey': ['....bbbb', '...bbbbb', 'bbbbbttt', 'btbbttwk', 'btbbttkk', 'bbbbtttt',
               '.bbtttkt', '..bttttk', '...btttt', '..rrrrrr', '.tbbrttr', '.t.bbttt', '...bbbbb', '..bbb...'],
    'mole': ['....BBBB', '..BBbbbb', '.Bbbbbbb', '.Bbbwkbb', 'Bbbbkkbb', 'Bbbbbbpp', 'Bbttbppp',
             'Bbbttttt', 'Bbbtttww', 'Bbbbttww', 'Bttbbttt', 'BtttBbbb', 'Bbbbbbbb'],
    'dog': ['....tttt', '..bbtttt', '.bbbtttt', 'bbbttwkt', 'bbbttkkt', 'bbbttttt', 'bbbtwwww',
            '.bbtwwkk', '..ttwwwk', '...twwww', '....wwpp', '.....wpp'],
    'cat': ['oo......', 'opo.....', 'oppooooo', 'ooooooOo', 'oooooooO', 'oowkoooo', 'oogkoooo',
            'ooooooww', 'wwooowpp', 'oooowwwk', 'wwoowkkw', '.oooowww', '...ooooo'],
    'rabbit': ['..www...', '..wpw...', '..wpw...', '..wpw...', '..wpww..', '.wwwwwww', 'wwwwwwww',
               'wwwkwwww', 'wwwkwwww', 'wppwwwpp', 'wppwwwwk', '.wwwwwkk', '..wwwwwk'],
    'elephant': ['....aaaa', '.AA.aaaa', 'AppAaaaa', 'AppAawka', 'AppAakka', 'AppAaaaa', 'AAaAaaaa',
                 '.AAAaAaa', '....wAaa', '....wwaa', '......aa', '......Aa', '......aaa'[:8]],
    'heart': ['........', '..rrr...', '.rwwrr..', 'rwrrrrr.', 'rwrrrrrr', 'rrrrrrrr', '.rrrrrrr',
              '..rrrrrr', '...RRrrr', '....RRrr', '.....RRr', '......RR'],
}

GRIDS = {
    'banana': ['..........B...', '.........bb...', '.........yy...', '........yyyy..', '........yywy..',
               '........yywY..', '.......yyywY..', '......yyyyyY..', '...yyyyyywyY..', 'yyyyyywwyyY...',
               'Byyyyyyyyy....', '.YYyyyyyY.....', '...YYYYY......'],
    'apple': ['......B...', '......B.gg', '.....BgggG', '..rrrBrrr.', '.rwwrrrrrr', 'rwwrrrrrrr',
              'rwrrrrrrrr', 'rrrrrrrrrr', 'rrrrrrrrrR', 'rrrrrrrrRR', '.rrrrrrRR.', '..RRRRRR..'],
    'orange': ['.....gg...', '....BggG..', '..ooBooo..', '.owwoooooo', 'owwooooooo', 'owoooooooo',
               'oooooooOoo', 'ooOooooooO', 'ooooooooOO', 'oooooooOOO', '.ooOooOOO.', '..OOOOOO..'],
    'grape': ['......B...', '....ggBgg.', '.....GBG..', '.vvPvvPvvP', 'vwvPvwPvwP', 'vvPPvvPvvP',
              '.PPvvPPvP.', '..vwvPvwP.', '..vvPPvvP.', '...PPvPP..', '....vwP...', '....vvP...', '.....PP...'],
    'strawberry': ['.....G......', '..gg.G.gg...', '.gggggggggg.', '..rggggggr..', '.rrrrggrrrr.',
                   'rwrrrrrrrrrr', 'rwryrrryrrrr', 'rrrrrrrrryrr', '.rryrryrrrr.', '.rrrrrrrrRr.',
                   '..rryrrrRR..', '...rrrrRR...', '....RRRR....'],
    'basket': ['....BBBBBB....', '...B......B...', '..B........B..', '..B........B..', 'yyyyyyyyyyyyyy',
               'YYYYYYYYYYYYYY', '.bYbbYbbYbbYb.', '.YbYYbYYbYYbY.', '.bYbbYbbYbbYb.', '..YbYYbYYbYY..',
               '..bYbbYbbYbb..', '...BBBBBBBB...'],
    'left': ['......ss', '....ssss', '..ssssss', 'ssssssss', 'ssssssss', '..ssssss', '....ssss', '......ss'],
    'up': ['.....ss.....', '....ssss....', '...ssssss...', '..ssssssss..', '.ssssssssss.', 'ssssssssssss',
           '....ssss....', '....ssss....', '....ssss....'],
}
for name, half in HALVES.items():
    GRIDS[name] = [row + row[::-1] for row in half]
GRIDS['right'] = [row[::-1] for row in GRIDS['left']]


def pixels(rows):
    return {(x + 1, y + 1): COLORS[c] for y, row in enumerate(rows) for x, c in enumerate(row) if c != '.'}


def svg(width, height, cells, extra=''):
    paths = {}
    for (x, y), color in sorted(cells.items(), key=lambda item: (item[0][1], item[0][0])):
        paths.setdefault(color, []).append(f'M{x} {y}h1v1h-1z')
    body = ''.join(f'<path fill="{color}" d="{"".join(d)}"/>' for color, d in paths.items())
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
            f'shape-rendering="crispEdges"{extra}>{body}</svg>\n')


def sprite(rows):
    cells = pixels(rows)
    edge = {(x + dx, y + dy): INK for x, y in cells for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
            if (x + dx, y + dy) not in cells}
    width, height = max(map(len, rows)) + 2, len(rows) + 2
    # Square picture, sprite centred, so every sprite can share one CSS box.
    side = max(width, height)
    dx, dy = (side - width) // 2, side - height
    return svg(side, side, {(x + dx, y + dy): c for (x, y), c in {**edge, **cells}.items()})


def block(width, height, colour):
    return svg(width, height, {(x, y): COLORS[c] if len(c) == 1 else c
                               for x in range(width) for y in range(height) if (c := colour(x, y))},
               ' preserveAspectRatio="none"')


def brick(x, y):
    if y in (0, 7) or x == (7 if y < 4 else 3) and y < 7 or x == (15 if y < 4 else 11):
        return 'k'
    return 't' if y in (1, 4) else 'b'


QUESTION = ['.wwww.', 'ww..ww', '....ww', '...ww.', '..ww..', '......', '..ww..']


def question(x, y):
    if x in (0, 15) or y in (0, 15):
        return 'k'
    if (x, y) in ((2, 2), (13, 2), (2, 13), (13, 13)):
        return 'B'
    for dx, dy, c in ((0, 0, 'w'), (1, 1, 'B')):
        if 0 <= y - 4 - dy < 7 and 0 <= x - 5 - dx < 6 and QUESTION[y - 4 - dy][x - 5 - dx] == 'w':
            return c
    return 'Y' if x == 14 or y == 14 else 'y'


def pipe(x, y):
    lip = y < 6
    if not lip and x in (0, 1, 22, 23):
        return None
    left, right = (0, 23) if lip else (2, 21)
    if x in (left, right) or y in (0, 5):
        return 'k'
    at = (x - left) / (right - left)
    return 'g' if at < .18 else '#b8f27a' if at < .34 else 'g' if at < .66 else 'G'


def main():
    OUT.mkdir(exist_ok=True)
    for name, rows in GRIDS.items():
        (OUT / f'{name}.svg').write_text(sprite(rows))
    (OUT / 'brick.svg').write_text(block(16, 8, brick))
    (OUT / 'question.svg').write_text(block(16, 16, question))
    (OUT / 'pipe.svg').write_text(block(24, 18, pipe))
    cloud = ['..........wwww..........', '.......wwwwwwwwww.......', '......wwwwwwwwwwwwww....',
             '...wwwwwwwwwwwwwwwwww...', '.wwwwwwwwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwwwwwwww',
             '.wwwwwwwwwwwwwwwwwwwwww.', '...aaaaaaaaaaaaaaaaaa...']
    (OUT / 'cloud.svg').write_text(svg(26, 10, {**pixels(cloud)}))


if __name__ == '__main__':
    main()
