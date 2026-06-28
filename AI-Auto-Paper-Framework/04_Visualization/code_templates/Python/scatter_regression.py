"""Inspired by Matplotlib / Seaborn example galleries."""

import matplotlib.pyplot as plt
import seaborn as sns


def plot_scatter_regression(df, x, y, hue=None, title=None):
    fig, ax = plt.subplots(figsize=(7, 5))
    sns.scatterplot(data=df, x=x, y=y, hue=hue, alpha=0.75, ax=ax)
    sns.regplot(data=df, x=x, y=y, scatter=False, color="black", ax=ax)
    ax.set_title(title or "")
    return fig, ax

