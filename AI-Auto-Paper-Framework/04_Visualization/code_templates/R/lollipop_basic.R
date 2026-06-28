# Basic lollipop chart template

library(ggplot2)

# Required columns:
# category, value

plot_lollipop_basic <- function(data, category = "category", value = "value", title = NULL) {
  ggplot(data, aes(x = reorder(.data[[category]], .data[[value]]), y = .data[[value]])) +
    geom_segment(aes(xend = .data[[category]], y = 0, yend = .data[[value]]), color = "grey70") +
    geom_point(size = 2.8, color = "#2b8cbe") +
    coord_flip() +
    theme_minimal(base_size = 12) +
    labs(title = title, x = NULL, y = value)
}

