# Grouped violin plot template

library(ggplot2)

# Required columns:
# group, value

plot_violin_grouped <- function(data, group = "group", value = "value", title = NULL) {
  ggplot(data, aes(x = .data[[group]], y = .data[[value]], fill = .data[[group]])) +
    geom_violin(alpha = 0.5, color = "grey40") +
    geom_boxplot(width = 0.12, outlier.shape = NA, alpha = 0.75) +
    theme_minimal(base_size = 12) +
    theme(legend.position = "none") +
    labs(title = title, x = group, y = value)
}

