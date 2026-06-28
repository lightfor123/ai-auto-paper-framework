"""Raster display template for environmental and geospatial grids."""

import matplotlib.pyplot as plt


def plot_raster_imshow(array, title=None, cmap="viridis"):
    fig, ax = plt.subplots(figsize=(8, 6))
    im = ax.imshow(array, cmap=cmap)
    ax.set_title(title or "")
    fig.colorbar(im, ax=ax, shrink=0.8)
    return fig, ax

