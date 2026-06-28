# Scatterplot template for research figures

library(ggplot2)

# Required columns:
# x, y
# Optional columns:
# group, label

plot_scatter_basic <- function(data, x, y, group = NULL, title = NULL) {
  aes_args <- list(x = as.name(x), y = as.name(y))
  if (!is.null(group)) {
    aes_args$color <- as.name(group)
  }

  p <- ggplot(data, do.call(aes, aes_args)) +
    geom_point(alpha = 0.75, size = 2.4) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = x, y = y, color = group)

  p
}

