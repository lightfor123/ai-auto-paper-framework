"""Choropleth template inspired by GeoPandas mapping docs."""

import matplotlib.pyplot as plt


def plot_choropleth_geopandas(gdf, column, title=None, cmap="viridis"):
    fig, ax = plt.subplots(figsize=(8, 6))
    gdf.plot(column=column, cmap=cmap, linewidth=0.1, edgecolor="white", legend=True, ax=ax)
    ax.set_axis_off()
    ax.set_title(title or "")
    return fig, ax

