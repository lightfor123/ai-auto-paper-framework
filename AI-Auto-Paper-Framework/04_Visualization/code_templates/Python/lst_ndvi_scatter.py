"""LST-NDVI relationship template."""

import matplotlib.pyplot as plt
import seaborn as sns


def plot_lst_ndvi_scatter(df, ndvi="ndvi", lst="lst", hue=None, title=None):
    fig, ax = plt.subplots(figsize=(7, 5))
    sns.scatterplot(data=df, x=ndvi, y=lst, hue=hue, alpha=0.55, ax=ax)
    sns.regplot(data=df, x=ndvi, y=lst, scatter=False, color="black", ax=ax)
    ax.set_title(title or "")
    return fig, ax

