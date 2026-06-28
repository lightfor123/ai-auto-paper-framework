# Grouped density plot template

library(ggplot2)

# Required columns:
# value
# Optional columns:
# group

plot_density_grouped <- function(data, value = "value", group = NULL, title = NULL) {
  aes_args <- list(x = as.name(value))
  if (!is.null(group)) {
    aes_args$fill <- as.name(group)
    aes_args$color <- as.name(group)
  }

  ggplot(data, do.call(aes, aes_args)) +
    geom_density(alpha = 0.3) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = value, y = "Density", fill = group, color = group)
}

