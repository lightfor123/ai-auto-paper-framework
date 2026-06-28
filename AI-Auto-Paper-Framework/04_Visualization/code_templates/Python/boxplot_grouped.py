"""Grouped boxplot template inspired by Seaborn examples."""

import matplotlib.pyplot as plt
import seaborn as sns


def plot_boxplot_grouped(df, x, y, title=None):
    fig, ax = plt.subplots(figsize=(7, 5))
    sns.boxplot(data=df, x=x, y=y, ax=ax)
    ax.set_title(title or "")
    return fig, ax

