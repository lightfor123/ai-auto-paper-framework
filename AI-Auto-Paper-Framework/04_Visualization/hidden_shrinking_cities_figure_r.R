library(ggplot2)
library(dplyr)
library(readr)
library(patchwork)
library(ggrepel)
library(scales)

root <- normalizePath(getwd(), winslash = "/", mustWork = TRUE)
out_dir <- file.path(root, "hidden_shrinking_figure_output")
dir.create(out_dir, showWarnings = FALSE, recursive = TRUE)

city_coords <- read_csv(file.path(root, "china_city_map_coords_ascii.csv"), show_col_types = FALSE)
ninedash <- read_csv(file.path(root, "china_ninedash_coords.csv"), show_col_types = FALSE)
final_panel <- read_csv(file.path(root, "final_panel.csv"), show_col_types = FALSE)
b1_elasticity <- read_csv(file.path(root, "b1_elasticity.csv"), show_col_types = FALSE)

city_groups <- final_panel %>%
  filter(year == 2020) %>%
  distinct(city_code, city_name, group) %>%
  mutate(
    group_label = case_when(
      grepl("^G1", group) ~ "Growth",
      grepl("^G2", group) ~ "B1 hidden shrinkage",
      grepl("^G3", group) ~ "Shrinkage",
      TRUE ~ NA_character_
    ),
    group_code = case_when(
      group_label == "Growth" ~ "g1",
      group_label == "B1 hidden shrinkage" ~ "b1",
      group_label == "Shrinkage" ~ "g3",
      TRUE ~ NA_character_
    )
  )

map_a <- city_coords %>%
  left_join(city_groups, by = c("city_code_map" = "city_code"))

risk_map <- city_coords %>%
  left_join(
    b1_elasticity %>%
      transmute(
        code,
        name,
        risk_code = case_when(
          eps < 1 ~ "dilute",
          eps >= 1 & eps < 1.3 ~ "lag",
          eps >= 1.3 ~ "follow",
          TRUE ~ NA_character_
        ),
        risk_class = factor(risk_code, levels = c("follow", "lag", "dilute"))
      ),
    by = c("city_code_map" = "code")
  )

label_cities <- c(510500, 511500, 520200, 511600, 520400, 653100)
label_df <- city_coords %>%
  group_by(city_code_map, city_name_map) %>%
  summarise(x = mean(x), y = mean(y), .groups = "drop") %>%
  rename(label_name = city_name_map, code = city_code_map) %>%
  inner_join(
    b1_elasticity %>% select(code, name, risk_class, eps),
    by = "code"
  ) %>%
  filter(code %in% label_cities)

stats_df <- tibble::tribble(
  ~metric, ~group, ~value,
  "Built-up area growth", "Growth", 98.2,
  "Built-up area growth", "B1 hidden shrinkage", 114.6,
  "Built-up area growth", "Shrinkage", 147.9,
  "Population density change", "Growth", -41.4,
  "Population density change", "B1 hidden shrinkage", -54.7,
  "Population density change", "Shrinkage", -56.4,
  "POI density change", "Growth", 52.8,
  "POI density change", "B1 hidden shrinkage", 32.4,
  "POI density change", "Shrinkage", 17.6,
  "Public service radius change", "Growth", 4.2,
  "Public service radius change", "B1 hidden shrinkage", 25.3,
  "Public service radius change", "Shrinkage", 35.3
) %>%
  mutate(
    metric = factor(
      metric,
      levels = c(
        "Built-up area growth",
        "Population density change",
        "POI density change",
        "Public service radius change"
      )
    ),
    group = factor(group, levels = c("Growth", "B1 hidden shrinkage", "Shrinkage"))
  )

func_df <- tibble::tribble(
  ~metric, ~group, ~value,
  "Commercial-consumption", "Growth", 75.4,
  "Commercial-consumption", "B1 hidden shrinkage", 48.6,
  "Commercial-consumption", "Shrinkage", 36.7,
  "Public services", "Growth", -7.8,
  "Public services", "B1 hidden shrinkage", -36.3,
  "Public services", "Shrinkage", -45.1,
  "Education-healthcare", "Growth", 19.1,
  "Education-healthcare", "B1 hidden shrinkage", 24.3,
  "Education-healthcare", "Shrinkage", -15.6,
  "Leisure-entertainment", "Growth", 20.6,
  "Leisure-entertainment", "B1 hidden shrinkage", 12.6,
  "Leisure-entertainment", "Shrinkage", -0.6
) %>%
  mutate(
    metric = factor(
      metric,
      levels = c(
        "Commercial-consumption",
        "Public services",
        "Education-healthcare",
        "Leisure-entertainment"
      )
    ),
    group = factor(group, levels = c("Growth", "B1 hidden shrinkage", "Shrinkage"))
  )

group_cols <- c(
  "g1" = "#7FA6B8",
  "b1" = "#C75B6A",
  "g3" = "#D9A441"
)

group_cols_chart <- c(
  "Growth" = "#7FA6B8",
  "B1 hidden shrinkage" = "#C75B6A",
  "Shrinkage" = "#D9A441"
)

risk_cols <- c(
  "follow" = "#AFC9B7",
  "lag" = "#F4C97A",
  "dilute" = "#C75B6A"
)

theme_map <- function() {
  theme_void(base_family = "Arial") +
    theme(
      legend.position = "bottom",
      legend.title = element_blank(),
      legend.text = element_text(size = 9),
      plot.title = element_text(size = 12, face = "bold", hjust = 0),
      plot.subtitle = element_text(size = 9, hjust = 0),
      plot.margin = margin(6, 6, 6, 6)
    )
}

theme_chart <- function() {
  theme_classic(base_family = "Arial", base_size = 10) +
    theme(
      legend.position = "bottom",
      legend.title = element_blank(),
      legend.text = element_text(size = 8.5),
      axis.line = element_line(linewidth = 0.45, colour = "black"),
      axis.ticks = element_line(linewidth = 0.4, colour = "black"),
      axis.title.y = element_blank(),
      plot.title = element_text(size = 12, face = "bold", hjust = 0),
      plot.subtitle = element_text(size = 9, hjust = 0),
      plot.margin = margin(8, 8, 8, 8)
    )
}

panel_a <- ggplot() +
  geom_polygon(
    data = map_a,
    aes(x = x, y = y, group = feature_id, fill = group_code),
    colour = "white",
    linewidth = 0.08
  ) +
  geom_path(
    data = ninedash,
    aes(x = x, y = y, group = part_id),
    linewidth = 0.28,
    colour = "grey25"
  ) +
  coord_equal() +
  scale_fill_manual(
    values = group_cols,
    breaks = c("g1", "b1", "g3"),
    labels = c("Growth", "B1 hidden shrinkage", "Shrinkage"),
    na.value = "grey92"
  ) +
  labs(
    title = "a  National distribution of city types",
    subtitle = "B1 hidden shrinkage is highlighted as a distinct nationwide urban pattern."
  ) +
  theme_map() +
  theme(legend.position = "none")

panel_b <- ggplot() +
  geom_polygon(
    data = risk_map %>% filter(is.na(risk_class)),
    aes(x = x, y = y, group = feature_id),
    fill = "grey92",
    colour = "white",
    linewidth = 0.08
  ) +
  geom_polygon(
    data = risk_map %>% filter(!is.na(risk_class)),
    aes(x = x, y = y, group = feature_id, fill = risk_code),
    colour = "white",
    linewidth = 0.08
  ) +
  geom_path(
    data = ninedash,
    aes(x = x, y = y, group = part_id),
    linewidth = 0.28,
    colour = "grey25"
  ) +
  geom_label_repel(
    data = label_df,
    aes(x = x, y = y, label = label_name),
    family = "Arial",
    size = 2.6,
    label.size = 0.15,
    fill = alpha("white", 0.85),
    box.padding = 0.18,
    point.padding = 0.1,
    segment.size = 0.25,
    min.segment.length = 0
  ) +
  coord_equal() +
  scale_fill_manual(
    values = risk_cols,
    breaks = c("follow", "lag", "dilute"),
    labels = c("Follow-up", "Lagging", "Dilution"),
    drop = FALSE
  ) +
  labs(
    title = "b  Internal risk classes within B1 cities",
    subtitle = "Functional dilution is spatially concentrated rather than randomly scattered."
  ) +
  theme_map()

range_stats <- stats_df %>%
  group_by(metric) %>%
  summarise(xmin = min(value), xmax = max(value), .groups = "drop")

panel_c <- ggplot(stats_df, aes(x = value, y = metric, colour = group)) +
  geom_segment(
    data = range_stats,
    aes(x = xmin, xend = xmax, y = metric, yend = metric),
    inherit.aes = FALSE,
    colour = "grey78",
    linewidth = 1.1
  ) +
  geom_vline(xintercept = 0, linewidth = 0.35, linetype = "22", colour = "grey45") +
  geom_point(size = 2.8) +
  scale_colour_manual(values = group_cols_chart) +
  scale_x_continuous(labels = function(x) paste0(x, "%")) +
  labs(
    title = "c  Compact mismatch comparison",
    subtitle = "B1 cities expand land rapidly, but lag in function and public-service support.",
    x = "Change rate"
  ) +
  theme_chart()

range_func <- func_df %>%
  group_by(metric) %>%
  summarise(xmin = min(value), xmax = max(value), .groups = "drop")

panel_d <- ggplot(func_df, aes(x = value, y = metric, colour = group)) +
  geom_segment(
    data = range_func,
    aes(x = xmin, xend = xmax, y = metric, yend = metric),
    inherit.aes = FALSE,
    colour = "grey78",
    linewidth = 1.1
  ) +
  geom_vline(xintercept = 0, linewidth = 0.35, linetype = "22", colour = "grey45") +
  geom_point(size = 2.8) +
  scale_colour_manual(values = group_cols_chart) +
  scale_x_continuous(labels = function(x) paste0(x, "%")) +
  labs(
    title = "d  Functional decline by category",
    subtitle = "Public services show the clearest retreat in B1 hidden shrinking cities.",
    x = "Change rate"
  ) +
  theme_chart()

final_plot <- (panel_a + panel_b) / (panel_c + panel_d) +
  plot_layout(heights = c(1.15, 0.85))

png_path <- file.path(out_dir, "hidden_shrinking_cities_figure_v1.png")
pdf_path <- file.path(out_dir, "hidden_shrinking_cities_figure_v1.pdf")

ggsave(png_path, final_plot, width = 15.5, height = 10.8, units = "in", dpi = 320, bg = "white")
ggsave(pdf_path, final_plot, width = 15.5, height = 10.8, units = "in", device = cairo_pdf, bg = "white")

cat(png_path, "\n")
cat(pdf_path, "\n")
