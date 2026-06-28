# Time series line chart template

library(ggplot2)

# Required columns:
# time, value
# Optional columns:
# group

plot_line_timeseries <- function(data, time, value, group = NULL, title = NULL) {
  aes_args <- list(x = as.name(time), y = as.name(value))
  if (!is.null(group)) {
    aes_args$color <- as.name(group)
    aes_args$group <- as.name(group)
  }

  ggplot(data, do.call(aes, aes_args)) +
    geom_line(linewidth = 0.9, alpha = 0.9) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = time, y = value, color = group)
}

