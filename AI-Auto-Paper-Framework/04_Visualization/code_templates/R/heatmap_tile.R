# Inspired by R Graph Gallery heatmap examples:
# https://r-graph-gallery.com/heatmap.html
# https://r-graph-gallery.com/79-levelplot-with-ggplot2.html

library(ggplot2)

# Required columns:
# x, y, fill

plot_heatmap_tile <- function(data, x = "x", y = "y", fill = "fill", title = NULL) {
  ggplot(data, aes(x = .data[[x]], y = .data[[y]], fill = .data[[fill]])) +
    geom_tile() +
    theme_minimal(base_size = 12) +
    labs(title = title, x = x, y = y, fill = fill)
}

