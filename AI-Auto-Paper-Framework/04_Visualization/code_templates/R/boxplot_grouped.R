# Grouped boxplot template

library(ggplot2)

# Required columns:
# group, value

plot_boxplot_grouped <- function(data, group, value, title = NULL) {
  ggplot(data, aes(x = .data[[group]], y = .data[[value]])) +
    geom_boxplot(fill = "#87b8a9", alpha = 0.55, outlier.alpha = 0.6) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = group, y = value)
}

