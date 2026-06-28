"""Simple OD flow map template."""

import matplotlib.pyplot as plt


def plot_od_flow_map(df, x_from="x_from", y_from="y_from", x_to="x_to", y_to="y_to", title=None):
    fig, ax = plt.subplots(figsize=(8, 6))
    for _, row in df.iterrows():
        ax.plot([row[x_from], row[x_to]], [row[y_from], row[y_to]], alpha=0.35, color="#3182bd")
    ax.set_title(title or "")
    return fig, ax

