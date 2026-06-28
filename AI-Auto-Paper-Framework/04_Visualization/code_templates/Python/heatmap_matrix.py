"""Inspired by Matplotlib and Seaborn heatmap examples."""

import matplotlib.pyplot as plt
import seaborn as sns


def plot_heatmap_matrix(matrix, title=None, cmap="viridis"):
    fig, ax = plt.subplots(figsize=(7, 6))
    sns.heatmap(matrix, cmap=cmap, ax=ax)
    ax.set_title(title or "")
    return fig, ax

