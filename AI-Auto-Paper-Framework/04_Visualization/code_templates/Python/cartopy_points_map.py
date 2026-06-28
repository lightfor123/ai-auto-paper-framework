"""Point map template inspired by Cartopy examples."""

import matplotlib.pyplot as plt
import cartopy.crs as ccrs


def plot_cartopy_points_map(df, lon="lon", lat="lat", title=None):
    fig = plt.figure(figsize=(8, 6))
    ax = plt.axes(projection=ccrs.PlateCarree())
    ax.coastlines()
    ax.scatter(df[lon], df[lat], s=12, alpha=0.7, transform=ccrs.PlateCarree())
    ax.set_title(title or "")
    return fig, ax

