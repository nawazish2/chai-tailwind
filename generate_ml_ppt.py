#!/usr/bin/env python3
"""Generate a PowerPoint presentation on Types of Machine Learning."""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# Theme colors
PRIMARY = RGBColor(0x1E, 0x3A, 0x5F)      # dark blue
ACCENT = RGBColor(0x25, 0x63, 0xEB)         # blue
ACCENT2 = RGBColor(0x7C, 0x3A, 0xED)        # purple
TEXT = RGBColor(0x1F, 0x29, 0x37)           # near black
MUTED = RGBColor(0x6B, 0x72, 0x80)          # gray
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BG = RGBColor(0xF0, 0xF4, 0xFF)


def set_slide_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_title_bar(slide, title_text, subtitle_text=None):
    bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(10), Inches(1.35)
    )
    bar.fill.solid()
    bar.fill.fore_color.rgb = PRIMARY
    bar.line.fill.background()

    title_box = slide.shapes.add_textbox(Inches(0.6), Inches(0.25), Inches(8.8), Inches(0.7))
    tf = title_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = WHITE

    if subtitle_text:
        sub = slide.shapes.add_textbox(Inches(0.6), Inches(0.85), Inches(8.8), Inches(0.4))
        sp = sub.text_frame.paragraphs[0]
        sp.text = subtitle_text
        sp.font.size = Pt(14)
        sp.font.color.rgb = RGBColor(0xBF, 0xDB, 0xFE)


def add_bullets(slide, items, left=0.7, top=1.6, width=8.6, height=5.2, font_size=20):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.TOP

    for i, item in enumerate(items):
        if isinstance(item, tuple):
            text, level = item
        else:
            text, level = item, 0

        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = text
        p.level = level
        p.font.size = Pt(font_size - level * 2)
        p.font.color.rgb = TEXT
        p.space_after = Pt(10)


def add_card(slide, left, top, width, height, title, body, fill_color):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    shape.line.color.rgb = ACCENT
    shape.line.width = Pt(1)

    tb = slide.shapes.add_textbox(
        Inches(left + 0.2), Inches(top + 0.15), Inches(width - 0.4), Inches(height - 0.3)
    )
    tf = tb.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = title
    p.font.bold = True
    p.font.size = Pt(18)
    p.font.color.rgb = PRIMARY

    p2 = tf.add_paragraph()
    p2.text = body
    p2.font.size = Pt(13)
    p2.font.color.rgb = TEXT
    p2.space_before = Pt(8)


def build_presentation():
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    # --- Slide 1: Title ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, PRIMARY)

    title = slide.shapes.add_textbox(Inches(0.8), Inches(2.0), Inches(8.4), Inches(1.2))
    tp = title.text_frame.paragraphs[0]
    tp.text = "Types of Machine Learning"
    tp.font.size = Pt(44)
    tp.font.bold = True
    tp.font.color.rgb = WHITE
    tp.alignment = PP_ALIGN.CENTER

    sub = slide.shapes.add_textbox(Inches(0.8), Inches(3.3), Inches(8.4), Inches(0.6))
    sp = sub.text_frame.paragraphs[0]
    sp.text = "A beginner-friendly overview of how machines learn from data"
    sp.font.size = Pt(20)
    sp.font.color.rgb = RGBColor(0xBF, 0xDB, 0xFE)
    sp.alignment = PP_ALIGN.CENTER

    footer = slide.shapes.add_textbox(Inches(0.8), Inches(6.2), Inches(8.4), Inches(0.4))
    fp = footer.text_frame.paragraphs[0]
    fp.text = "Supervised  •  Unsupervised  •  Semi-supervised  •  Reinforcement"
    fp.font.size = Pt(14)
    fp.font.color.rgb = RGBColor(0x93, 0xC5, 0xFD)
    fp.alignment = PP_ALIGN.CENTER

    # --- Slide 2: What is ML? ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "What is Machine Learning?")
    add_bullets(slide, [
        "Machine Learning (ML) teaches computers to learn patterns from data — without being explicitly programmed for every rule.",
        "Instead of hard-coded logic, the model improves as it sees more examples.",
        "Core idea: Data → Model → Predictions / Decisions",
        ("Input data (images, text, numbers)", 1),
        ("Algorithm finds patterns", 1),
        ("Output: classify, predict, cluster, or act", 1),
        "Used in spam filters, recommendations, medical diagnosis, self-driving cars, and chatbots.",
    ])

    # --- Slide 3: Four main types ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "Four Main Types of ML", "How the algorithm learns from data")

    cards = [
        (0.5, 1.7, "Supervised", "Labeled data\nTeacher shows answers", RGBColor(0xDB, 0xEA, 0xFE)),
        (2.6, 1.7, "Unsupervised", "No labels\nFind hidden structure", RGBColor(0xED, 0xE9, 0xFE)),
        (4.7, 1.7, "Semi-supervised", "Few labels + lots of unlabeled\nBest of both worlds", RGBColor(0xD1, 0xFA, 0xE5)),
        (6.8, 1.7, "Reinforcement", "Rewards & penalties\nLearn by trial and error", RGBColor(0xFE, 0xF3, 0xC7)),
    ]
    for left, top, title, body, color in cards:
        add_card(slide, left, top, 2.0, 2.2, title, body, color)

    note = slide.shapes.add_textbox(Inches(0.7), Inches(4.3), Inches(8.6), Inches(1.5))
    np = note.text_frame.paragraphs[0]
    np.text = "Choosing the right type depends on: Do you have labels? Do you need predictions or discovery? Can the agent interact with an environment?"
    np.font.size = Pt(16)
    np.font.color.rgb = MUTED

    # --- Slide 4: Supervised Learning ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "1. Supervised Learning", "Learning with labeled examples (input + correct output)")
    add_bullets(slide, [
        "Training data includes both features (X) and labels (y).",
        "Goal: learn a mapping from inputs to known outputs.",
        "Two main tasks:",
        ("Classification — predict a category (spam/not spam, cat/dog)", 1),
        ("Regression — predict a number (house price, temperature)", 1),
        "Common algorithms: Linear Regression, Logistic Regression, Decision Trees, Random Forest, SVM, Neural Networks.",
        "Example: Train on 10,000 emails labeled spam/ham → classify new emails.",
    ])

    # --- Slide 5: Unsupervised Learning ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "2. Unsupervised Learning", "Finding patterns in data without labels")
    add_bullets(slide, [
        "No correct answers provided — the model explores structure on its own.",
        "Main tasks:",
        ("Clustering — group similar items (customer segments)", 1),
        ("Dimensionality reduction — simplify data (PCA, t-SNE)", 1),
        ("Association — find rules (people who buy X also buy Y)", 1),
        ("Anomaly detection — spot unusual behavior (fraud)", 1),
        "Common algorithms: K-Means, Hierarchical Clustering, DBSCAN, PCA, Autoencoders.",
        "Example: Group millions of customers by shopping behavior without predefined categories.",
    ])

    # --- Slide 6: Semi-supervised ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "3. Semi-Supervised Learning", "Small labeled set + large unlabeled set")
    add_bullets(slide, [
        "Labeling data is expensive and time-consuming.",
        "Uses a few labeled examples to guide learning on many unlabeled ones.",
        "Useful when labels are scarce but raw data is abundant.",
        "Techniques: self-training, pseudo-labeling, consistency regularization.",
        "Example: 1,000 medical images with diagnosis + 100,000 without labels → train a classifier.",
        "Common in: speech recognition, web content classification, medical imaging.",
    ])

    # --- Slide 7: Reinforcement Learning ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "4. Reinforcement Learning", "An agent learns by interacting with an environment")
    add_bullets(slide, [
        "Agent takes actions → receives rewards or penalties → updates strategy.",
        "No labeled dataset; learning happens through trial and error.",
        "Key concepts: Agent, Environment, State, Action, Reward, Policy.",
        "Goal: maximize cumulative reward over time.",
        "Algorithms: Q-Learning, Deep Q-Network (DQN), Policy Gradient, PPO.",
        "Examples: game-playing (Chess, Go), robotics, autonomous driving, recommendation tuning.",
    ])

    # --- Slide 8: Comparison table ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "Quick Comparison", "At a glance")

    rows, cols = 5, 5
    table_shape = slide.shapes.add_table(rows, cols, Inches(0.5), Inches(1.7), Inches(9.0), Inches(4.5))
    table = table_shape.table

    headers = ["Type", "Labels?", "Goal", "Example Task", "Example Algorithm"]
    data = [
        ["Supervised", "Yes", "Predict output", "Email spam detection", "Random Forest"],
        ["Unsupervised", "No", "Find structure", "Customer clustering", "K-Means"],
        ["Semi-supervised", "Partial", "Use both", "Image classification", "Pseudo-labeling"],
        ["Reinforcement", "Rewards", "Maximize reward", "Game AI / Robotics", "Q-Learning / PPO"],
    ]

    for c, h in enumerate(headers):
        cell = table.cell(0, c)
        cell.text = h
        for p in cell.text_frame.paragraphs:
            p.font.bold = True
            p.font.size = Pt(12)
            p.font.color.rgb = WHITE
        cell.fill.solid()
        cell.fill.fore_color.rgb = PRIMARY

    for r, row in enumerate(data, start=1):
        for c, val in enumerate(row):
            cell = table.cell(r, c)
            cell.text = val
            for p in cell.text_frame.paragraphs:
                p.font.size = Pt(11)
                p.font.color.rgb = TEXT
            if r % 2 == 0:
                cell.fill.solid()
                cell.fill.fore_color.rgb = RGBColor(0xF8, 0xFA, 0xFC)

    # --- Slide 9: How to choose ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "How to Choose the Right Type?")
    add_bullets(slide, [
        "Do you have labeled data for every example?",
        ("Yes → Supervised Learning", 1),
        ("No → Unsupervised or Reinforcement", 1),
        "Do you have a few labels and lots of unlabeled data?",
        ("Yes → Semi-Supervised Learning", 1),
        "Is there an environment where an agent can act and get feedback?",
        ("Yes → Reinforcement Learning", 1),
        "Need to predict a value or category? → Supervised",
        "Need to discover groups or patterns? → Unsupervised",
    ])

    # --- Slide 10: Real-world applications ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "Real-World Applications")
    add_card(slide, 0.5, 1.7, 4.3, 1.8, "Supervised", "Face recognition, loan approval, weather forecasting", RGBColor(0xDB, 0xEA, 0xFE))
    add_card(slide, 5.2, 1.7, 4.3, 1.8, "Unsupervised", "Market segmentation, document topic modeling", RGBColor(0xED, 0xE9, 0xFE))
    add_card(slide, 0.5, 3.8, 4.3, 1.8, "Semi-supervised", "Speech-to-text, protein structure prediction", RGBColor(0xD1, 0xFA, 0xE5))
    add_card(slide, 5.2, 3.8, 4.3, 1.8, "Reinforcement", "AlphaGo, warehouse robots, ad bidding", RGBColor(0xFE, 0xF3, 0xC7))

    # --- Slide 11: Summary ---
    slide = prs.slides.add_slide(blank)
    set_slide_bg(slide, PRIMARY)

    title = slide.shapes.add_textbox(Inches(0.8), Inches(1.8), Inches(8.4), Inches(0.8))
    tp = title.text_frame.paragraphs[0]
    tp.text = "Key Takeaways"
    tp.font.size = Pt(36)
    tp.font.bold = True
    tp.font.color.rgb = WHITE
    tp.alignment = PP_ALIGN.CENTER

    points = [
        "Supervised — learn from labeled examples to predict outcomes",
        "Unsupervised — discover hidden patterns without labels",
        "Semi-supervised — leverage scarce labels + abundant unlabeled data",
        "Reinforcement — learn optimal actions through rewards in an environment",
    ]
    box = slide.shapes.add_textbox(Inches(1.2), Inches(2.8), Inches(7.6), Inches(3.0))
    tf = box.text_frame
    for i, pt in enumerate(points):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = f"•  {pt}"
        p.font.size = Pt(18)
        p.font.color.rgb = RGBColor(0xE0, 0xE7, 0xFF)
        p.space_after = Pt(14)

    thanks = slide.shapes.add_textbox(Inches(0.8), Inches(6.0), Inches(8.4), Inches(0.5))
    th = thanks.text_frame.paragraphs[0]
    th.text = "Thank you!  Questions?"
    th.font.size = Pt(22)
    th.font.color.rgb = RGBColor(0x93, 0xC5, 0xFD)
    th.alignment = PP_ALIGN.CENTER

    output = "/workspace/Types_of_Machine_Learning.pptx"
    prs.save(output)
    print(f"Saved: {output}")
    return output


if __name__ == "__main__":
    build_presentation()
