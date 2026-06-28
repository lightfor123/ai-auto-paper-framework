from pathlib import Path
import pandas as pd


ROOT = Path(r"D:\CodexFigureTemp")


def main() -> None:
    final_panel = pd.read_csv(ROOT / "final_panel.csv", encoding="utf-8-sig")
    category_panel = pd.read_csv(ROOT / "category_panel.csv", encoding="utf-8-sig")
    b1 = pd.read_csv(ROOT / "b1_elasticity.csv", encoding="utf-8-sig")

    city_type = (
        final_panel.loc[final_panel["year"] == 2020, ["city_code", "city_name", "group"]]
        .drop_duplicates()
        .assign(
            group_code=lambda d: d["group"].map(
                {
                    "G1_增长型": "g1",
                    "G2_B1隐性收缩": "b1",
                    "G3_收缩型": "g3",
                }
            ),
            group_label=lambda d: d["group_code"].map(
                {
                    "g1": "Growth",
                    "b1": "B1 hidden shrinkage",
                    "g3": "Shrinkage",
                }
            ),
        )
    )

    b1["risk_code"] = b1["eps"].apply(
        lambda x: "dilute" if x < 1 else ("lag" if x < 1.3 else "follow")
    )
    b1["risk_label"] = b1["risk_code"].map(
        {"dilute": "Dilution", "lag": "Lagging", "follow": "Follow-up"}
    )

    poi_change = (
        final_panel.loc[final_panel["group"] == "G2_B1隐性收缩", ["city_code", "city_name", "year", "poi_density"]]
        .pivot_table(
            index=["city_code", "city_name"],
            columns="year",
            values="poi_density",
            aggfunc="median",
        )
        .reset_index()
    )
    poi_change.columns.name = None
    poi_change = poi_change.rename(columns={2012: "poi_density_2012", 2020: "poi_density_2020"})

    cat_sub = category_panel.loc[
        category_panel["group"] == "G2_B1隐性收缩",
        [
            "city_code",
            "city_name",
            "year",
            "f_商业消费",
            "f_教育医疗",
            "f_公共服务",
            "f_休闲娱乐",
            "r_公共服务",
        ],
    ].copy()

    wide = cat_sub.pivot_table(index=["city_code", "city_name"], columns="year", aggfunc="median")
    wide.columns = [f"{col}_{year}" for col, year in wide.columns]
    wide = wide.reset_index()

    def pct(new, old):
        return (new - old) / old * 100

    wide["commerce_pct"] = pct(wide["f_商业消费_2020"], wide["f_商业消费_2012"])
    wide["edu_pct"] = pct(wide["f_教育医疗_2020"], wide["f_教育医疗_2012"])
    wide["public_service_pct"] = pct(wide["f_公共服务_2020"], wide["f_公共服务_2012"])
    wide["leisure_pct"] = pct(wide["f_休闲娱乐_2020"], wide["f_休闲娱乐_2012"])
    wide["public_service_radius_pct"] = pct(wide["r_公共服务_2020"], wide["r_公共服务_2012"])

    b1_metrics = (
        b1.merge(poi_change, left_on=["code", "name"], right_on=["city_code", "city_name"], how="left")
        .merge(
            wide[
                [
                    "city_code",
                    "city_name",
                    "commerce_pct",
                    "edu_pct",
                    "public_service_pct",
                    "leisure_pct",
                    "public_service_radius_pct",
                ]
            ],
            on=["city_code", "city_name"],
            how="left",
        )
        .drop(columns=["city_code", "city_name"])
    )

    dilution_heatmap = (
        b1_metrics.loc[b1_metrics["risk_code"] == "dilute", [
            "code",
            "name",
            "eps",
            "d_pct",
            "commerce_pct",
            "public_service_pct",
            "edu_pct",
            "leisure_pct",
            "public_service_radius_pct",
        ]]
        .sort_values("eps")
    )

    city_type.to_csv(ROOT / "city_type_map.csv", index=False, encoding="utf-8-sig")
    b1_metrics.to_csv(ROOT / "b1_city_metrics_v2.csv", index=False, encoding="utf-8-sig")
    dilution_heatmap.to_csv(ROOT / "b1_dilution_heatmap_v2.csv", index=False, encoding="utf-8-sig")
    print("prepared city_type_map.csv")
    print("prepared b1_city_metrics_v2.csv")
    print("prepared b1_dilution_heatmap_v2.csv")


if __name__ == "__main__":
    main()
