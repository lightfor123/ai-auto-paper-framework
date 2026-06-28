# Geography Research Lineage Map 2000-2026

- Selected records: 126607
- Scope: title-metadata thematic corpus derived from the 2000-2026 full inventory

## Phase structure

- Phase 1 Foundation (2000-2007): 22207 records | natural=17498, human=3353, urban=3438
  - leading subthemes: Climate and Meteorology (11223); Land Surface and Remote Sensing (2079); Cryosphere, Coast and Ocean (1894); Ecology and Biodiversity (1487); Governance and Policy (1373); Hazards and Environmental Change (865); Hydrology and Water (855); Urban Form and Built Environment (805)
- Phase 2 Observation and Risk Turn (2008-2014): 27559 records | natural=19747, human=5997, urban=5533
  - leading subthemes: Climate and Meteorology (12119); Land Surface and Remote Sensing (2522); Governance and Policy (2363); Cryosphere, Coast and Ocean (2098); Ecology and Biodiversity (2018); Housing, Community and Settlement (1298); Hazards and Environmental Change (1266); Hydrology and Water (1078)
- Phase 3 Urban Sustainability Expansion (2015-2019): 29170 records | natural=18998, human=7623, urban=7672
  - leading subthemes: Climate and Meteorology (11541); Governance and Policy (2727); Land Surface and Remote Sensing (2469); Ecology and Biodiversity (1976); Cryosphere, Coast and Ocean (1828); Land Use and Territorial Development (1714); Housing, Community and Settlement (1696); Hazards and Environmental Change (1496)
- Phase 4 Resilience Decarbonization Convergence (2020-2026): 47671 records | natural=30452, human=12216, urban=16756
  - leading subthemes: Climate and Meteorology (18637); Land Surface and Remote Sensing (4374); Governance and Policy (4219); Urban Climate and Heat (3121); Cryosphere, Coast and Ocean (3002); Hazards and Environmental Change (2961); Ecology and Biodiversity (2790); Housing, Community and Settlement (2541)

## Bridge subthemes

- Climate and Meteorology: 53520 records | domains=natural_geography; human_geography; urban_studies | span=3
- Land Surface and Remote Sensing: 11444 records | domains=natural_geography; human_geography; urban_studies | span=3
- Governance and Policy: 10682 records | domains=natural_geography; human_geography; urban_studies | span=3
- Cryosphere, Coast and Ocean: 8822 records | domains=natural_geography; human_geography; urban_studies | span=3
- Ecology and Biodiversity: 8271 records | domains=natural_geography; human_geography; urban_studies | span=3
- Hazards and Environmental Change: 6588 records | domains=natural_geography; human_geography; urban_studies | span=3
- Housing, Community and Settlement: 6189 records | domains=natural_geography; human_geography; urban_studies | span=3
- Urban Climate and Heat: 5694 records | domains=natural_geography; human_geography; urban_studies | span=3
- Land Use and Territorial Development: 5575 records | domains=natural_geography; human_geography; urban_studies | span=3
- Economy, Industry and Transition: 5242 records | domains=natural_geography; human_geography; urban_studies | span=3

## Mermaid lineage map

```mermaid
flowchart LR
  NG["Natural Geography"] --> P1["Phase 1 Foundation\n2000-2007"]
  HG["Human Geography"] --> P1
  US["Urban Studies"] --> P1
  P1 --> P2["Phase 2 Observation and Risk Turn\n2008-2014"]
  P2 --> P3["Phase 3 Urban Sustainability Expansion\n2015-2019"]
  P3 --> P4["Phase 4 Resilience Decarbonization Convergence\n2020-2026"]
  P1 --> S11["Climate and Meteorology\nLand Surface and Remote Sensing\nCryosphere, Coast and Ocean"]
  P2 --> S22["Climate and Meteorology\nLand Surface and Remote Sensing\nGovernance and Policy\nCryosphere, Coast and Ocean"]
  P3 --> S33["Climate and Meteorology\nGovernance and Policy\nLand Surface and Remote Sensing\nEcology and Biodiversity"]
  P4 --> S44["Climate and Meteorology\nLand Surface and Remote Sensing\nGovernance and Policy\nUrban Climate and Heat"]
  B1["Governance and Policy"] --- HG
  B1 --- US
  B1 --- NG
  B2["Land Surface and Remote Sensing"] --- NG
  B2 --- US
  B3["Hazards and Environmental Change"] --- NG
  B3 --- HG
  B3 --- US
  B4["Urban Sustainability and Transition"] --- US
  B4 --- HG
  B5["Justice, Vulnerability and Wellbeing"] --- HG
  B5 --- US
```

## Output package

- taxonomy overview: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\taxonomy_overview.json
- subtheme summaries: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\subtheme_summary.csv
- corridor summaries: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\corridor_summary.csv
- phase summaries: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\phase_summary.csv
- bridge subthemes: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\bridge_subthemes.csv
- per-subtheme CSV folder: <PROJECT_ROOT>/journal_access_lab\selection\geography_taxonomy_2000_2026\subthemes
