"""Basic network visualization template."""

import matplotlib.pyplot as plt
import networkx as nx


def plot_network_basic(edges, source="source", target="target", title=None):
    graph = nx.from_pandas_edgelist(edges, source=source, target=target)
    pos = nx.spring_layout(graph, seed=42)
    fig, ax = plt.subplots(figsize=(8, 6))
    nx.draw_networkx(graph, pos=pos, node_size=180, font_size=8, edge_color="grey", ax=ax)
    ax.set_title(title or "")
    ax.axis("off")
    return fig, ax

