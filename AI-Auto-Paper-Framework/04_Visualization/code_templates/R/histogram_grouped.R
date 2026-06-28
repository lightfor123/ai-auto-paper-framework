# Grouped histogram template

library(ggplot2)

# Required columns:
# value
# Optional columns:
# group

plot_histogram_grouped <- function(data, value, group = NULL, bins = 30, title = NULL) {
  aes_args <- list(x = as.name(value))
  if (!is.null(group)) {
    aes_args$fill <- as.name(group)
  }

  p <- ggplot(data, do.call(aes, aes_args)) +
    geom_histogram(bins = bins, alpha = 0.55, position = "identity", color = "white") +
    theme_minimal(base_size = 12) +
    labs(title = title, x = value, y = "Count", fill = group)

  p
}

