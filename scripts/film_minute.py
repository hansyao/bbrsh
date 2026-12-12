"""Editorial timeline for the 60-second English cut. Times are whole seconds."""
from textwrap import wrap


CUES = [
    (6, 'From a window joint to a moving escalator, the details are in the components.'),
    (9, 'Shanghai HongBang supports elevator projects with door operators, drive components and parts for home elevators.'),
    (5, 'For escalators, we supply steps and comb plates.'),
    (4, 'Our Nantong base has an automated line for escalator steps.'),
    (9, 'Shanghai Barbara supplies machined window connectors, vehicle brackets and aluminum rails for solar carports.'),
    (5, 'One manufacturing base in Nantong supports both Shanghai sales teams.'),
    (5, 'Its capabilities include die casting, aluminum extrusion and CNC machining.'),
    (9, 'Depending on the project, we can measure dimensions, check corrosion resistance or test how parts withstand repeated loads.'),
    (8, 'Send us your drawings, specifications and expected annual volume. Let’s discuss your project.'),
]

# Each cut references a subtitle; several picture changes can share one spoken line.
CUTS = [
    (0, 2, 'connector'), (0, 2, 'operator'), (0, 2, 'step'),
    (1, 4, 'lift'), (1, 5, 'drive'),
    (2, 2, 'escalator'), (2, 3, 'comb'), (3, 4, 'step-line'),
    (4, 3, 'glazing'), (4, 3, 'vehicle'), (4, 3, 'solar'),
    (5, 5, 'base'), (6, 5, 'process'),
    (7, 3, 'dimension'), (7, 3, 'corrosion'), (7, 3, 'fatigue'), (8, 8, 'contact'),
]

if [sum(t for c, t, _ in CUTS if c == i) for i in range(len(CUES))] != [t for t, _ in CUES]:
    raise ValueError('Picture cuts and spoken cues are not aligned')

CHAPTER = [0, 1, 2, 2, 3, 4, 4, 5, 6]
SECTIONS = ['FIELD NOTES', 'ELEVATOR COMPONENTS', 'ESCALATOR COMPONENTS', 'BUILDING & TRANSPORT',
            'NANTONG MANUFACTURING', 'TESTING & INSPECTION', 'PROJECT ENQUIRIES']

# Source crop rectangles refer to the original deck or the website images in pixels.
# Slide 8: all three crops are above the customer marks at the bottom of the slide.
SPIGOT = ('product-spigots.jpg', '302:96:168:95')
DOOR = ('product-elevator-parts.jpg', '284:121:12:12')
STEP = ('ppt:escalator', '408:157:1081:151')
COMB = ('ppt:escalator', '177:127:1076:470')

# Two headline lines, picture label, image and crop for the editorial specimen spreads.
SPREADS = {
    'connector': ('The hidden', 'connection.', '01   /   WINDOW JOINT', *SPIGOT),
    'operator': ('Behind the', 'elevator door.', '02   /   DOOR MECHANISM', *DOOR),
    'step': ('Beneath', 'each step.', '03   /   ESCALATOR STEP', *STEP),
    'lift': ('Home elevator', 'components.', 'APPLICATION   /   HOME ELEVATOR', 'product-elevator-parts.jpg', '199:286:311:0'),
    'escalator': ('Escalators', 'in service.', 'APPLICATION   /   ESCALATOR', 'product-escalator.jpg', None),
    'step-line': ('From casting', 'to a step.', 'AUTOMATION   /   STEP PRODUCTION', 'capability-die-casting.jpg', '196:91:73:156'),
    'glazing': ('Glazing', 'connectors.', 'BUILDINGS   /   MACHINED SPIGOTS', *SPIGOT),
    'vehicle': ('Vehicle', 'brackets.', 'TRANSPORT   /   PRECISION PARTS', 'product-vehicle-parts.jpg', '380:202:13:39'),
    'solar': ('Solar', 'carports.', 'ENERGY   /   ALUMINUM MOUNTING SYSTEM', 'product-solar-parts.jpg', None),
    'dimension': ('Measure', 'dimensions.', 'METROLOGY   /   COORDINATE MEASURING MACHINE', 'capability-testing.jpg', '133:133:64:3'),
    'corrosion': ('Check corrosion', 'resistance.', 'EXPOSURE   /   SALT SPRAY TESTING', 'capability-testing.jpg', '108:114:190:20'),
    'fatigue': ('Test repeated', 'loading.', 'DURABILITY   /   DYNAMIC FATIGUE', 'capability-testing.jpg', '185:100:46:157'),
}


def compose(i, rect, line, draw_text, photo, draw_plate, lang='en'):
    cue, _, key = CUTS[i]
    if lang == 'zh':
        from film_zh import CAPTIONS, translate
        rows = CAPTIONS[cue].splitlines()
    else:
        def translate(value):
            return value
        rows = wrap(CUES[cue][1], width=80, break_long_words=False)

    def text(x, y, value, *args, **kwargs):
        return draw_text(x, y, translate(value), *args, **kwargs)

    def plate(x, y, w, h, value):
        return draw_plate(x, y, w, h, translate(value))

    chapter = CHAPTER[cue]
    dark = chapter in (0, 2, 4, 6)
    bgc, fg, sub, edge = (('#18262b', '#ffffff', '#b8c8c8', '#405158') if dark else
                          ('#f7f6f1', '#18262b', '#4b6068', '#c1cdca'))
    accent = '#f26b1d'
    bg = rect(0, 0, 1920, 1080, bgc) + photo('brand-mark.png', 93, 56, 52, 52)
    bg += text(166, 96, 'BARBARA', 43, fg, True)
    bg += text(1818, 92, 'COMPANY FILM     /     SHANGHAI', 24, sub, mono=True, anchor='end')
    bg += line(96, 138, 1824, 138, edge) + rect(96, 194, 45, 5, accent)
    bg += text(163, 208, f'{chapter+1:02d}    {SECTIONS[chapter]}', 27, sub, mono=True)
    bg += line(96, 854, 1824, 854, edge)
    for j, label in enumerate(('INTRO', 'LIFTS', 'STEPS', 'PARTS', 'BASE', 'TEST', 'CONTACT')):
        x = 100 + j*251
        bg += rect(x, 1007, 28, 4, accent if j == chapter else edge)
        bg += text(x+43, 1017, label, 23, fg if j == chapter else sub, mono=True)

    def field(x, y, w, h, label, file, crop=None):
        return plate(x, y, w, h, label) + photo(file, x+36, y+35, w-72, h-112, crop)

    art, copy = '', ''
    if key in SPREADS:
        a, b, label, file, crop = SPREADS[key]
        copy += text(90, 435, a, 96, fg, True) + text(90, 542, b, 96, fg, True)
        source = ['Product studies', 'Shanghai HongBang', 'Shanghai HongBang', 'Shanghai Barbara',
                  'JZ manufacturing base', 'JZ inspection equipment', 'Export enquiries'][chapter]
        copy += line(98, 618, 203, 618, accent, 5) + text(96, 690, source, 38, sub)
        art += field(886, 256, 908, 527, label, file, crop)
    elif key in ('drive', 'comb'):
        lift = key == 'drive'
        copy += text(90, 353, 'Inside the elevator door.' if lift else 'Steps and comb plates.', 91, fg, True)
        cards = ([('01   /   DOOR OPERATORS & DRIVE PARTS', *DOOR),
                  ('02   /   FRAMES & MOUNTING PARTS', 'product-elevator-parts.jpg', '287:155:13:122')]
                 if lift else [('01   /   STEP DETAIL', *STEP), ('02   /   COMB PLATE', *COMB)])
        for j, card in enumerate(cards):
            art += field(96 + 868*j, 407, 839, 387, *card)
    elif key == 'base':
        copy += text(90, 417, 'One base.', 114, fg, True) + text(90, 535, 'Two sales teams.', 88, fg, True)
        copy += text(97, 677, '150,000 m²', 85, fg, True) + text(98, 743, 'Nantong JZ manufacturing site', 36, sub)
        art += field(895, 292, 900, 449, 'NANTONG   /   MANUFACTURING SITE', 'factory-hall.jpg')
    elif key == 'process':
        copy += text(90, 350, 'Manufacturing capabilities.', 88, fg, True)
        for j, card in enumerate([
            ('DIE CASTING', 'capability-die-casting.jpg', '197:87:72:35'),
            ('EXTRUSION', 'capability-extrusion.jpg', '397:109:61:152'),
            ('CNC MACHINING', 'capability-cnc.jpg', '200:90:62:33'),
        ]):
            art += field(96+582*j, 418, 554, 360, *card)
    elif key == 'contact':
        copy += text(90, 417, 'Let’s discuss', 111, fg, True) + text(90, 535, 'your drawings.', 111, fg, True)
        copy += text(98, 652, 'Steve Zhang   /   Export enquiries', 38, sub)
        copy += text(92, 752, 'steve.zhang@bbrsh.com', 74, fg, True) + rect(98, 779, 803, 4, accent)
        art += rect(1150, 266, 642, 505, '#23363b') + photo('brand-mark.png', 1348, 315, 248, 248)
        art += text(1470, 626, 'BARBARA', 64, fg, True, anchor='middle')
        art += text(1470, 696, 'Shanghai Barbara Co., Ltd.', 35, sub, anchor='middle')
    else:
        raise ValueError(f'Unknown cut {key}')

    # Captions live on the fixed background so they stay still across internal cuts.
    if len(rows) > 2:
        raise ValueError(f'Caption too long: {rows}')
    for j, row in enumerate(rows):
        bg += draw_text(96, (931 if len(rows) == 1 else 909) + j*49, row, 39, fg)
    return bg, art, copy