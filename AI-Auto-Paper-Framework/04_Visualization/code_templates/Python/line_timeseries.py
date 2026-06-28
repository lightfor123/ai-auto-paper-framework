"""Simple time series line chart template."""

import matplotlib.pyplot as plt
import seaborn as sns


def plot_line_timeseries(df, x, y, hue=None, title=None):
    fig, ax = plt.subplots(figsize=(8, 5))
    sns.lineplot(data=df, x=x, y=y, hue=hue, ax=ax)
    ax.set_title(title or "")
    return fig, ax

