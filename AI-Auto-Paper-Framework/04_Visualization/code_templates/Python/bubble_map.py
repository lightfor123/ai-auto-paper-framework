"""Bubble map template."""

import matplotlib.pyplot as plt


def plot_bubble_map(df, lon="lon", lat="lat", size="size", title=None):
    fig, ax = plt.subplots(figsize=(8, 6))
    ax.scatter(df[lon], df[lat], s=df[size], alpha=0.5, color="#2b8cbe")
    ax.set_title(title or "")
    return fig, ax

