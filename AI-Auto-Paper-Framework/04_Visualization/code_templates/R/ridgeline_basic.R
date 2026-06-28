# Inspired by R Graph Gallery ridgeline examples:
# https://r-graph-gallery.com/ridgeline-plot
# https://r-graph-gallery.com/294-basic-ridgeline-plot

library(ggplot2)
library(ggridges)

# Required columns:
# x, group

plot_ridgeline_basic <- function(data, x = "x", group = "group", title = NULL) {
  ggplot(data, aes(x = .data[[x]], y = .data[[group]], fill = .data[[group]])) +
    geom_density_ridges(alpha = 0.6, color = "white") +
    theme_ridges() +
    theme(legend.position = "none") +
    labs(title = title, x = x, y = group)
}

