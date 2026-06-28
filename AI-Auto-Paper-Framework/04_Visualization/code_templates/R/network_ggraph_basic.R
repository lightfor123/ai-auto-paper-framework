# Inspired by R Graph Gallery network section:
# https://r-graph-gallery.com/network

library(ggraph)
library(igraph)
library(ggplot2)

# edges must include: from, to

plot_network_ggraph_basic <- function(edges, directed = FALSE, title = NULL) {
  graph <- graph_from_data_frame(edges, directed = directed)

  ggraph(graph, layout = "fr") +
    geom_edge_link(alpha = 0.35, colour = "grey60") +
    geom_node_point(size = 3, colour = "#2b8cbe") +
    geom_node_text(aes(label = name), repel = TRUE, size = 3) +
    theme_void() +
    labs(title = title)
}

