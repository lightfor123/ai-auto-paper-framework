# Basic grouped barplot template

library(ggplot2)

# Required columns:
# category, value
# Optional columns:
# group

plot_barplot_grouped <- function(data, category = "category", value = "value",
                                 group = NULL, title = NULL) {
  aes_args <- list(x = as.name(category), y = as.name(value))
  if (!is.null(group)) {
    aes_args$fill <- as.name(group)
  }

  ggplot(data, do.call(aes, aes_args)) +
    geom_col(position = position_dodge(width = 0.8), width = 0.7) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = category, y = value, fill = group)
}

