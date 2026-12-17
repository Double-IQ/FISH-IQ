# FishIQ – Master Project Blueprint

**South African Fishing Intelligence Platform**

| Document control | Details |
|---|---|
| Project | FishIQ |
| Document | Master Project Blueprint |
| Version | 1.9 |
| Created | 1 December 2026 |
| Status | Foundation / Research – M1.1 in progress |
| Initial region | Eastern Cape, South Africa |
| Initial reference location | Gqeberha |
| Long-term coverage | Nationwide South Africa |
| Platform | Mobile-first Progressive Web Application |

---

# 1. PROJECT VISION

## 1.1 Purpose

FishIQ will be a comprehensive South African fishing intelligence platform designed to help anglers determine:

- Where to fish.
- Which fish species to target.
- When the best fishing opportunities are likely to occur.
- What environmental conditions influence fish activity.
- Which locations offer the most promising fishing conditions.

The platform will combine marine and freshwater environmental information, satellite observations, underwater terrain, biological information, historical fishing records and community catch reports.

The objective is to develop an independent, data-driven fishing prediction system specifically suited to South African conditions.

## 1.2 Product philosophy

FishIQ must:

1. Prioritise reliable, verifiable information.
2. Use South African data wherever possible.
3. Combine multiple independent data sources.
4. Develop species-specific predictions.
5. Clearly communicate uncertainty and data limitations.
6. Improve continuously using actual fishing results.
7. Remain useful even when community catch reports are limited.

## 1.3 Reference applications

The following applications will be used for functionality research:

**Fishing Points**
- Marine conditions.
- Tide information.
- Weather and forecasts.
- Fishing locations.
- Mapping and fishing activity indicators.

**Fishbrain**
- Catch reporting.
- Species identification and information.
- Fishing locations.
- Community features.
- Historical catch information.

FishIQ will independently implement suitable functionality using its own architecture, data and prediction algorithms.

---

# 2. PRODUCT SCOPE

## 2.1 Fishing environments

The long-term application will support:

- Coastal and offshore fishing.
- Shore and rock fishing.
- Boat fishing.
- Estuary and lagoon fishing.
- River fishing.
- Dam and freshwater fishing.

## 2.2 Initial geographic rollout

The first development and validation region will be the Eastern Cape.

Initial locations:

1. Gqeberha.
2. Jeffreys Bay.
3. St Francis Bay.
4. Port Alfred.
5. East London.

The technical architecture must support nationwide coverage from the beginning, even though initial data collection and validation will concentrate on the Eastern Cape.

## 2.3 Initial species database

Initial marine species research:

- Kob / Kabeljou.
- Yellowtail.
- Geelbek.
- Shad / Elf.
- Snoek.
- Cape bream.
- Blacktail.
- Garrick / Leervis.
- Hottentot.
- Various tuna species.

Initial freshwater species research:

- Bass.
- Carp.
- Tilapia.
- Barbel.
- Trout.

Species inclusion, distribution and legal fishing restrictions must be researched and verified.

---

# 3. MASTER DEVELOPMENT ROADMAP

Development will be divided into eight major phases.

Every phase must contain:

- Objectives.
- Detailed tasks.
- Research requirements.
- Dependencies.
- Expected deliverables.
- Testing requirements.
- Acceptance criteria.
- Outstanding questions.
- Completion status.

No phase will be considered complete merely because development work has started or code has been written.

---

# 4. PHASE 1 – RESEARCH AND DATA FEASIBILITY

**Priority: Highest**

## Objective

Determine which South African and international datasets can realistically support FishIQ.

We must establish what information exists, where it comes from, how it can be accessed and whether it is suitable for commercial use.

## 4.1 Reference application research

Investigate Fishing Points and Fishbrain.

Tasks:

1. Document all publicly visible features.
2. Analyse map functionality.
3. Analyse fishing forecast functionality.
4. Investigate species information.
5. Investigate tide and marine condition displays.
6. Analyse catch reporting.
7. Identify features requiring external hardware.
8. Distinguish publicly available information from proprietary functionality.
9. Identify features particularly relevant to South African anglers.
10. Produce a comparison and feature requirements assessment.

Deliverable: Reference application functionality report.

## 4.2 South African data provider investigation

Investigate:

- South African Navy Hydrographic Office (SANHO).
- Department of Forestry, Fisheries and the Environment (DFFE).
- Ocean and Coastal Information Management System (OCIMS).
- Marine Information Management System (MIMS).
- Southern African Data Centre for Oceanography (SADCO).
- South African universities and marine research institutions.
- Department of Water and Sanitation (DWS).
- South African Weather Service (SAWS).
- Relevant research organisations and commercial providers.

For every provider, establish:

1. Available datasets.
2. Geographical coverage.
3. Spatial resolution.
4. Temporal resolution.
5. Historical data availability.
6. Download options.
7. API availability.
8. Access restrictions.
9. Licensing conditions.
10. Commercial usage rights.
11. Costs.
12. Reliability and known limitations.

Deliverable: Initial South African data-source register.

## 4.3 International data providers

Investigate:

- Copernicus Marine Service.
- GEBCO.
- NOAA.
- NASA Earth observation datasets.
- Global oceanographic databases.
- Suitable satellite ocean-colour services.
- Suitable global and regional weather models.

Determine which international datasets can supplement missing South African information.

Deliverable: International data-source assessment.

## 4.4 Data feasibility assessment

Classify every investigated dataset:

- Available and verified.
- Available but requires permission.
- Available with commercial restrictions.
- Available but insufficiently detailed.
- Available but outdated.
- Paid access.
- Unavailable.
- Requires further investigation.

Deliverable: Data feasibility report and list of outstanding research questions.

**Phase 1 acceptance criteria:**

- All major data categories investigated.
- Initial providers identified.
- Important access and licensing restrictions documented.
- Data gaps identified.
- Preliminary technical feasibility established.

---

# 5. PHASE 2 – BATHYMETRY AND UNDERWATER MAPPING

**Priority: Critical research dependency**

## Objective

Determine how detailed and accurate underwater maps can realistically become across South Africa.

Bathymetric information may be one of our most difficult data requirements. We must investigate this thoroughly before designing fishing hotspot functionality around detailed seabed information.

## 5.1 GEBCO investigation

Tasks:

1. Obtain the latest available GEBCO bathymetry grid.
2. Obtain the corresponding source Type Identifier (TID) grid.
3. Extract Eastern Cape coverage.
4. Inspect Gqeberha and surrounding fishing areas.
5. Compare apparent grid resolution with actual source information.
6. Identify areas of interpolation.
7. Identify areas supported by measured bathymetric information.
8. Assess seabed detail and suitability for fishing maps.
9. Investigate update frequency.
10. Document licensing and attribution requirements.

Important distinction: A 15 arc-second grid does not mean the seabed has been directly surveyed at that resolution.

## 5.2 SANHO investigation

Tasks:

1. Identify relevant hydrographic survey products.
2. Investigate bathymetric survey archives.
3. Establish whether historical survey information is available.
4. Determine the geographical coverage of surveys.
5. Investigate survey resolution and measurement accuracy.
6. Establish the process for requesting access.
7. Investigate commercial licensing and costs.
8. Determine whether selected datasets can be licensed for FishIQ.
9. Record unavailable or restricted information.

## 5.3 OCIMS and MIMS investigation

Tasks:

1. Search available marine spatial datasets.
2. Investigate bathymetric records.
3. Investigate research vessel survey records.
4. Identify datasets contributed by universities.
5. Identify data custodians.
6. Investigate downloadable datasets.
7. Investigate available map services.
8. Record access restrictions.
9. Compare information against GEBCO.
10. Identify possible higher-resolution alternatives.

## 5.4 Additional survey investigation

Investigate:

- University research surveys.
- Historical hydrographic surveys.
- Scientific vessel measurements.
- Harbour and port survey records.
- Commercial hydrographic survey providers.
- Fishing vessel depth measurements.
- Crowdsourced sonar information.

## 5.5 Bathymetry fallback strategy

FishIQ will support a tiered mapping approach.

**Level 1 – Official high-resolution surveys**

Use verified and appropriately licensed hydrographic surveys.

**Level 2 – Research surveys**

Use suitable university and research-vessel datasets.

**Level 3 – Global bathymetry**

Use GEBCO and other suitable global datasets.

**Level 4 – Crowdsourced measurements**

Investigate contributions from fishing vessels and compatible sonar devices.

Data must be quality-controlled before incorporation.

## 5.6 Mapping quality classification

Every mapped area should have an associated data-quality classification.

Possible classifications:

- Directly surveyed.
- Research-derived.
- Modelled or interpolated.
- Coarse global estimate.
- Unknown source quality.

The application must never present interpolated or coarse depth information as detailed surveyed seabed information.

**Phase 2 deliverables:**

- Eastern Cape bathymetry coverage assessment.
- Bathymetry source register.
- Data-quality assessment.
- Mapping resolution recommendations.
- Access and licensing report.
- Fallback strategy.
- National bathymetry feasibility assessment.

---

# 6. PHASE 3 – ENVIRONMENTAL DATA INFRASTRUCTURE

## Objective

Establish the automated collection, storage, processing and monitoring infrastructure.

## 6.1 Ocean temperature

Investigate:

- Satellite sea surface temperature.
- Modelled ocean temperature.
- Historical temperature observations.
- Temperature at different depths.
- Temperature fronts.
- Seasonal variations.

Determine the most suitable combination of satellite observations and model data.

## 6.2 Ocean currents

Investigate:

- Surface current direction.
- Surface current speed.
- Current changes.
- Ocean eddies.
- Upwelling.
- Agulhas Current behaviour.
- Regional circulation patterns.

## 6.3 Ocean colour and biological productivity

Investigate:

- Chlorophyll-a concentration.
- Satellite ocean colour.
- Phytoplankton indicators.
- Water productivity.
- Suspended material.
- Water clarity indicators where suitable.Account for cloud cover, satellite gaps and limitations in interpreting chlorophyll as an indicator of fish presence.

## 6.4 Weather conditions

Investigate:

- Wind speed.
- Wind direction.
- Gusts.
- Atmospheric pressure.
- Pressure changes.
- Rainfall.
- Air temperature.
- Humidity.

## 6.5 Waves and swell

Investigate:

- Significant wave height.
- Swell direction.
- Swell period.
- Wind waves.
- Wave forecasts.
- Coastal exposure.

## 6.6 Tidal information

Investigate:

- Official tide predictions.
- Tide height.
- High and low water.
- Incoming and outgoing tide.
- Tidal range.
- Local variations.
- Appropriate tidal datum.

Official tide information must be assessed for licensing before commercial use.

## 6.7 Moon and astronomical information

Investigate:

- Moon phase.
- Moonrise and moonset.
- Sunrise and sunset.
- Lunar illumination.
- Seasonal astronomical patterns.

## 6.8 Freshwater conditionsInvestigate available information relating to:

- Dam levels.
- Water temperature.
- River flow.
- Water quality.
- Rainfall.
- Water releases.
- Seasonal conditions.

## 6.9 Data infrastructure implementation

Tasks:

1. Establish data provider connections.
2. Implement automated retrieval.
3. Standardise units.
4. Standardise coordinates.
5. Standardise timestamps to UTC internally.
6. Convert to South African local time for display.
7. Store original source timestamps.
8. Record retrieval and processing times.
9. Implement historical data storage.
10. Implement caching.
11. Implement data-quality checks.
12. Implement missing-data handling.
13. Implement monitoring and failure alerts.
14. Document every data transformation.

**Phase 3 deliverable:** Operational environmental data infrastructure.

---

# 7. PHASE 4 – SOUTH AFRICAN SPECIES INTELLIGENCE

## Objective

Develop a reliable biological knowledge base for individual South African fish species.

## 7.1 Species research

For each species, investigate:

- Scientific name.
- Common South African names.
- Geographic distribution.
- Preferred habitat.
- Preferred depth range.
- Temperature preferences.
- Seasonal distribution.
- Feeding behaviour.
- Spawning periods.
- Migration patterns.
- Tidal influences.
- Relevant environmental factors.
- Conservation status.
- Legal size limits.
- Bag limits.
- Seasonal restrictions.

## 7.2 Research sources

Investigate:

- South African fisheries research.
- DFFE scientific publications.
- South African university research.
- Peer-reviewed scientific papers.
- Species distribution databases.
- Regional fisheries information.
- Verified local fishing records.

## 7.3 Species knowledge database

Each species record should include:

- Unique species identifier.
- Scientific name.
- Common names.
- Habitat information.
- Geographic distribution.
- Environmental preferences.
- Seasonal information.
- Supporting references.
- Confidence in available information.
- Last reviewed date.

**Phase 4 deliverable:** Verified South African species knowledge base.

---

# 8. PHASE 5 – FISHING INTELLIGENCE AND PREDICTION ENGINE

## Objective

Develop our own species-specific fishing prediction algorithms.

## 8.1 Prediction variables

Investigate the influence of:

- Water temperature.
- Temperature fronts.
- Ocean currents.
- Chlorophyll indicators.
- Bathymetry.
- Habitat suitability.
- Tide movement.
- Wind.
- Swell.
- Atmospheric pressure.
- Moon phase.
- Time of day.
- Season.
- Historical catches.

Different variables will carry different importance depending on the species and fishing environment.

## 8.2 Prediction development

Tasks:

1. Establish baseline species models.
2. Define environmental suitability variables.
3. Investigate species-specific weighting.
4. Develop location suitability calculations.
5. Develop feeding opportunity indicators.
6. Identify potential habitat hotspots.
7. Develop recommended fishing windows.
8. Develop prediction confidence calculations.
9. Store historical predictions.
10. Compare predictions with actual catches.
11. Identify model weaknesses.
12. Improve algorithms using validated observations.

## 8.3 Prediction output

FishIQ should eventually answer:

- Which species are worth targeting?
- Where are conditions most promising?
- What time should I fish?
- What environmental factors are favourable?
- Which conditions are unfavourable?
- How reliable is this prediction?

Scores must represent estimated fishing suitability, not a guaranteed probability of catching a fish.

**Phase 5 deliverable:** Independently developed and testable prediction engine.

---

# 9. PHASE 6 – APPLICATION DEVELOPMENT

## Objective

Build the FishIQ mobile-first PWA.

## 9.1 Application structure

Initial proposed sections:

1. Home dashboard.
2. Interactive fishing map.
3. Fishing forecast.
4. Species intelligence.
5. Fishing conditions.
6. Catch reports.
7. Fishing history.
8. User profile.
9. Application settings.

## 9.2 Interactive fishing map

Investigate and implement:

- South African coastline.
- Inland water bodies.
- Bathymetric depth contours.
- Reefs and underwater structures where supported by reliable data.
- Environmental overlays.
- Potential fishing hotspots.
- GPS positioning.
- Distance measurement.
- Map layer controls.
- Data-quality indicators.

## 9.3 Fishing forecast

Display:

- Overall fishing suitability.
- Species-specific recommendations.
- Recommended locations.
- Best fishing windows.
- Tide information.
- Marine conditions.
- Weather.
- Prediction confidence.

## 9.4 Species profiles

Display:

- Species photographs.
- Identification information.
- Distribution.
- Habitat.
- Seasonal patterns.
- Preferred environmental conditions.
- Legal fishing information.

## 9.5 Catch reporting

Allow users to submit:

- Species.
- Location.
- Date and time.
- Catch size and weight.
- Bait or lure.
- Fishing method.
- Environmental conditions.
- Optional photograph.

Implement privacy controls for precise fishing locations.

## 9.6 Technical implementation

Establish:

- PWA architecture.
- Backend services.
- Database structure.
- Mapping framework.
- API architecture.
- Authentication.
- User permissions.
- Scheduled data collection.
- Caching.
- Offline support.
- Security.
- Backup and recovery.
- Monitoring.

**Phase 6 deliverable:** Functional FishIQ application.

---

# 10. PHASE 7 – EASTERN CAPE PILOT AND VALIDATION

## Objective

Test FishIQ against actual fishing conditions and results.

## 10.1 Initial pilot locations

- Gqeberha.
- Jeffreys Bay.
- St Francis Bay.
- Port Alfred.
- East London.

## 10.2 Validation tasks

1. Verify incoming environmental data.
2. Check timestamp consistency.
3. Check geographical accuracy.
4. Validate bathymetry quality.
5. Generate daily species predictions.
6. Record prediction history.
7. Collect actual catch reports.
8. Compare predicted and observed conditions.
9. Measure prediction performance.
10. Identify seasonal differences.
11. Identify location-specific differences.
12. Refine prediction algorithms.

## 10.3 Performance measurement

Track:

- Prediction accuracy.
- Species recommendation performance.
- Fishing window performance.
- Location recommendation performance.
- Data availability.
- Data freshness.
- Prediction confidence calibration.

Do not confuse a favourable fishing suitability score with a verified catch probability.

**Phase 7 deliverable:** Validated Eastern Cape pilot.

---

# 11. PHASE 8 – NATIONAL EXPANSION

## Objective

Expand FishIQ to all major South African fishing regions.

Investigate and progressively add:

- Western Cape.
- Northern Cape.
- Eastern Cape.
- KwaZulu-Natal.
- Free State.
- Gauteng.
- Mpumalanga.
- Limpopo.
- North West.

Extend coverage to coastal areas, dams, rivers and estuaries.

Additional tasks:

1. Expand environmental data coverage.
2. Expand species information.
3. Expand fishing location databases.
4. Improve regional prediction models.
5. Increase community participation.
6. Validate predictions in new regions.
7. Monitor national data availability.
8. Improve application performance.
9. Establish ongoing research and maintenance.

**Phase 8 deliverable:** Nationwide South African fishing intelligence platform.

---

# 12. DATA SOURCE REGISTER

This register is the starting point for investigating all potential data providers.

Every source must eventually have a documented assessment.

| Provider | Intended use | Initial status |
|---|---|---|
| SANHO | Hydrographic surveys and tides | Investigate access and licensing |
| GEBCO | Global bathymetry | Initial source identified |
| OCIMS | South African marine data discovery | Portal identified |
| MIMS / SADCO | Historical marine observations | Repository identified |
| Copernicus Marine | Temperature, currents and ocean models | Products identified |
| NASA | Satellite observations | Investigate suitable products |
| SAWS | South African weather | Investigate API and licensing || DWS | Inland water information | Investigate datasets |
| Universities | Research surveys and biological data | Investigate availability || Commercial providers | Supplementary marine and mapping data | Investigate if necessary |

No provider will be marked fully verified until its actual data products, access, usage rights and suitability have been tested.

## Required source record

For each dataset, record:

1. Provider.
2. Dataset name.
3. Dataset description.
4. Geographical coverage.
5. Spatial resolution.
6. Temporal resolution.
7. Historical availability.
8. Update frequency.
9. Access method.
10. Licensing.
11. Commercial rights.
12. Cost.
13. Known limitations.
14. Quality assessment.
15. Alternative source.
16. Verification date.
17. Current implementation status.

---

# 13. TECHNICAL ARCHITECTURE REQUIREMENTS

The final architecture will be selected following research and feasibility testing.

The system must support:

- Multiple independent data providers.
- Automated data collection.
- Historical environmental storage.
- Species-specific prediction models.
- Geographical queries.
- Map overlays.
- User-generated catch records.
- Data-quality monitoring.
- Nationwide expansion.
- Secure authentication.
- Backups and disaster recovery.

## Data integrity rules

1. Retain source timestamps.
2. Store UTC internally.
3. Display South African local time where appropriate.
4. Never combine observations from different times without clearly identifying the difference.
5. Record source and retrieval time.
6. Distinguish observed data from modelled data.
7. Handle missing information explicitly.
8. Never invent missing values.
9. Track dataset versions.
10. Preserve historical predictions for validation.

---

# 14. TESTING AND QUALITY ASSURANCE

Each feature must have defined acceptance criteria.

Testing categories:

- Data accuracy.
- Data freshness.
- API reliability.
- Geographic accuracy.
- Timestamp consistency.
- Prediction validation.
- Mobile usability.
- PWA functionality.
- Offline behaviour.
- Security.
- Performance.
- Backup and recovery.

A feature is not complete until the required tests have passed.

Known limitations must be documented rather than hidden.

---

# 15. PROJECT MANAGEMENT AND CHANGE CONTROL

This document is the single authoritative source of truth for FishIQ.

## 15.1 Change management

Every significant change must include:

- Date.
- Affected section.
- Previous requirement.
- New requirement.
- Reason for change.
- Impact on other components.
- Approval status.
## 15.2 Feature status definitions
**Planned:** Identified but not yet investigated or approved.

**Researching:** Under investigation.

**Blocked:** Dependent on unresolved information or access.

**Approved:** Requirements and approach accepted.

**In development:** Implementation underway.

**Testing:** Implementation complete but not yet verified.

**Complete:** Acceptance criteria passed.

**Deferred:** Intentionally postponed.

**Rejected:** Investigated and not proceeding.

## 15.3 Milestone closure

Every phase must have:

1. Completed tasks.
2. Outstanding tasks.
3. Research findings.
4. Known limitations.
5. Testing results.
6. Approved decisions.
7. Updated roadmap.
8. Next phase dependencies.

No phase may be silently skipped.

---

# 16. INITIAL PROJECT RISKS

| Risk | Mitigation |
|---|---|
| Limited high-resolution bathymetry | Multiple data sources and fallback levels |
| Restricted hydrographic data | Investigate access and licensing early |
| Insufficient local catch records | Develop community reporting |
| Inconsistent environmental data | Quality checks and source comparison |
| Cloud-obstructed satellite imagery | Alternative observations and model data |
| Poor regional model resolution | Investigate higher-resolution alternatives |
| Inaccurate species assumptions | Use scientific references and validation |
| Prediction uncertainty | Confidence indicators and historical testing |
| Data provider changes | Modular provider integrations |
| Commercial data costs | Assess costs before architectural commitments |

---

# 17. OUTSTANDING RESEARCH QUESTIONS

These questions must be resolved as the project progresses.

### Bathymetry

- What high-resolution South African seabed surveys can we access?
- Can SANHO provide or license suitable information?
- Which Eastern Cape locations have the best surveyed coverage?
- Can university and research-vessel datasets fill gaps?
- Can commercial fishing sonar data be used?
- What resolution is realistically achievable?

### Marine data

- Which temperature dataset is best for the Eastern Cape?
- Which current model represents the Agulhas Current adequately?
- Which satellite ocean-colour products are suitable?
- What are the best wave and swell forecast sources?
- Can we access useful historical datasets?

### Tides

- What official tidal prediction data can we legally use?
- Are suitable API or automated retrieval options available?
- What are the restrictions on commercial redistribution?

### Species intelligence

- Which species have sufficient scientific information for initial models?
- Which species are most important to Eastern Cape anglers?
- Which environmental factors have demonstrated predictive value?

### Commercial and operational

- What will the data infrastructure cost?
- Which datasets require paid licences?
- What are the hosting requirements?
- What are the expected data storage requirements?
- Which third-party services introduce operational dependencies?

---

---

# 21. PROJECT PROGRESS UPDATE – 2 DECEMBER 2026

**Document version:** 1.5  
**Purpose:** Record verified project progress since the initial blueprint was prepared.  
**This update does not mark Phase 1 or Phase 2 complete.**

## 21.1 Project repository

The official project repository is:

- GitHub: https://github.com/Double-IQ/FISH-IQ

The repository was confirmed empty when checked on 2 December 2026. This master blueprint is being established as the repository's `README.md` and authoritative project reference. Future approved progress and decisions must be reflected here.

## 21.2 Current milestone position

**M1 – South African Data Feasibility Assessment: In progress.**

The immediate technical workstream is **M1.1 – Eastern Cape bathymetry data feasibility**, with Gqeberha / Algoa Bay as the initial detailed test area.

### GEBCO regional test

The following have been established:

- GEBCO 2026 is the selected global baseline candidate for the initial test.
- Its grid interval is 15 arc-seconds. This is grid spacing, not proof that the seabed was directly surveyed at that resolution.
- The matching Type Identifier (TID) grid is required so that measured and derived areas can be distinguished.
- The agreed regional extraction bounds are:
  - West: 24.0° E
  - East: 29.0° E
  - South: 34.9° S
  - North: 31.0° S
- Both the elevation grid and matching TID grid must be obtained and inspected together.
- The official GEBCO subset application and CEDA-hosted NetCDF/OPeNDAP archive routes have been identified.

**Important outstanding limitation:** Neither regional raster has yet been successfully downloaded into the project workspace. A direct CEDA data request failed at the network/DNS access stage in the working environment, and the browser-based GEBCO subset interface could not be operated from the available browser access. Therefore no actual regional depth values, TID distribution, or raster comparison has yet been analysed. The download and inspection tasks remain open.

### Eastern Cape higher-resolution survey leads

Research has identified a promising SAIAB / ACEP GeMaP lead:

- GeMaP is associated with multibeam sonar, backscatter and seabed mapping capability.
- An ACEP annual report records more than 45 km² of new multibeam data collected in Algoa Bay in 2022.
- Other research records indicate multibeam mapping in the wider East London–Kei Mouth area and additional unpublished survey datasets along parts of the Eastern Cape coast.
- These references establish promising survey leads, not confirmed access to complete, licensed, downloadable datasets.
The next investigation must establish exact survey footprints, data custodians, available processed bathymetry and backscatter, spatial resolution, vertical datum, access conditions, commercial-use permissions and any fees. SAIAB / ACEP GeMaP is a priority contact. No institutional dataset has yet been received or inspected.

### Other bathymetry discovery sources

The following sources have been identified for continued investigation:

- SANHO – official hydrographic survey records, charting information and access/licensing requirements.
- OCIMS – marine spatial data discovery and dataset-custodian identification.
- MIMS / SADCO – marine research and survey catalogue records.
- Council for Geoscience – geoscientific data catalogue and identified sonar-related records.
- SAEOSS – discovery of research datasets and associated metadata.

Identification of a portal or catalogue is not evidence that a particular dataset is downloadable or licensed for commercial redistribution. Those points remain to be verified for each dataset.

## 21.3 M1.1 task tracker

| Task | Status | Evidence / next action |
|---|---|---|
| Identify GEBCO regional bathymetry source | Complete | GEBCO 2026 identified |
| Identify matching TID source | Complete | GEBCO 2026 TID identified |
| Define Eastern Cape test bounds | Complete | 24.0°–29.0° E, 31.0°–34.9° S |
| Identify official regional download routes | Complete | GEBCO subset application and CEDA archive identified |
| Download and clip bathymetry grid | Outstanding | Obtain regional raster |
| Download and clip matching TID grid | Outstanding | Obtain matching regional raster |
| Inspect actual depth and TID values | Outstanding | Requires both rasters |
| Identify Algoa Bay multibeam survey lead | Complete – lead identified | ACEP report records >45 km² collected in 2022 |
| Obtain GeMaP survey footprint metadata | Partially complete | One 2022 Seascapes survey record located; it is not yet proven to represent the full >45 km² Algoa Bay collection |
| Obtain processed multibeam bathymetry/backscatter | Outstanding | Confirm custodian, format and availability |
| Verify resolution and vertical datum | Partially complete | One 2022 Seascapes record specifies 1 × 1 m bin size and MSL; tidal epoch is unknown |
| Confirm commercial-use permissions and costs | Restriction identified | The located 2022 Seascapes record is marked restricted and noncommercial; written commercial permission is still outstanding |
| Investigate SANHO survey access | In progress | Identify relevant Eastern Cape products and request process |
| Investigate OCIMS records and custodians | In progress | Identify underlying datasets and access routes |
| Investigate MIMS / SADCO survey records | In progress | Match catalogue records to usable files |
| Investigate CGS and SAEOSS records | In progress | SAEOSS Seascapes record verified; CGS access still to investigate |

## 21.4 Data-quality rules confirmed for bathymetry

The project will distinguish at least three practical levels:

1. **Regional baseline:** GEBCO or another suitable broad-coverage grid, with source quality interpreted using its TID or equivalent provenance metadata.
2. **Survey enhanced:** appropriately licensed and validated multibeam or singlebeam survey data, including metadata and backscatter where available.
3. **Fishing-ground detail:** verified seabed features such as reefs, ledges, gullies and pinnacles, supported by sufficiently detailed survey evidence and/or validated observations.

A coarse or interpolated grid must not be presented as detailed surveyed seabed. Bathymetry intended for fishing intelligence must not be represented as safe navigation data.

## 21.5 Immediate next actions

1. Obtain the agreed GEBCO 2026 regional elevation and TID subsets.
2. Inspect their actual values and provenance distribution.
3. Obtain the GeMaP / ACEP Algoa Bay survey footprint and metadata.
4. Establish whether processed multibeam bathymetry and backscatter can be licensed for FishIQ.
5. Continue SANHO, OCIMS, SADCO/MIMS and CGS discovery in parallel; institutional replies must not block work on public datasets.
6. Update this document with measured findings only after source files or authoritative metadata have been inspected.
## 21.6 Change log

| Date | Version | Change |
|---|---|---|
| 1 Dec 2026 | 1.0 | Initial master project blueprint created |
| 2 Dec 2026 | 1.1 | Recorded repository baseline, M1/M1.1 progress, GEBCO test bounds, bathymetry source leads, verified limitations and outstanding tasks |
| 2 Dec 2026 | 1.2 | Added a verified GeMaP Seascapes 2022 XYZ survey metadata record, footprint, 1 m bin size, datum/accuracy fields and noncommercial access restriction; added East London multibeam study evidence |
| 2 Dec 2026 | 1.3 | Verified GEBCO 2026 CEDA archive structure, separate elevation/TID NetCDF subset forms, public-domain/free-use statement, TID variable definitions and safety disclaimer; regional data extraction remains outstanding |
| 2 Dec 2026 | 1.4 | Added SAEOSS DOI/catalogue record and named SAIAB contact for Seascapes bathymetry; clarified catalogue licence field versus underlying metadata restriction; added peer-reviewed East London multibeam data provenance and resolution evidence |
| 2 Dec 2026 | 1.5 | Added UKZN thesis supervisors as the documented academic route for East London data enquiries and a separate >500 km² Eastern Cape multibeam coverage lead; explicitly prevented double-counting potentially overlapping survey coverage |
| 2 Dec 2026 | 1.6 | Clarified the distinction between SAEOSS's explicit “No License Provided” catalogue status and the separate GeMaP metadata's restricted/noncommercial statement; documented FishIQ's non-ownership and commercial-use assessment approach |
| 2 Dec 2026 | 1.7 | Added South African Copyright Act and case-law review of factual measurements versus data compilations; clarified SAEOSS catalogue metadata, resource availability and the unresolved legal effect of GeMaP access wording |
| 2 Dec 2026 | 1.8 | Reviewed the full public GeMaP survey inventory and the August 2026 ACEP 2027–2029 framework; identified new RV Observer survey opportunities in Algoa Bay and East London and a current platform contact |
| 2 Dec 2026 | 1.9 | Rechecked MIMS/SADCO access, identified a South Coast/Port St Johns bathymetry-cruise record and current Algoa Bay model products using SANHO chart bathymetry; added MIMS default CC BY-SA policy and Hydrographic Act copyright scope |

**Milestone discipline:** M1 and M1.1 remain open. No raster download, depth/TID analysis, institutional data receipt, commercial licence approval, or bathymetry validation is claimed by this update.

---

# 22. VERIFIED EASTERN CAPE MULTIBEAM RECORD – 2 DECEMBER 2026

This section records a significant advance in M1.1. A specific GeMaP survey metadata file has now been located and inspected. This is stronger evidence than a general reference to the platform or a published survey image.

## 22.1 GeMaP Seascapes 2022 – MB11_12_2022

The NRF-SAIAB GeMaP bathymetry portal links a metadata file for **MB11_12/2022 Seascapes Project**. The metadata file itself identifies the combined MB11_2022 and MB12_2022 surveys.

| Metadata field | Recorded value |
|---|---|
| Project | SeaScapes 2022 |
| Survey element | MB11_12_2022 |
| Survey date | 28 November 2022 |
| Survey type | Hydrographic survey |
| Associated data filename | MB11_12_2022.xyz |
| Data format | XYZ, tab-delimited |
| Recorded area | 18 km² |
| System | Multibeam echosounder |
| Vessel | RV Observer |
| Horizontal datum | WGS-84 |
| Projected coordinate system | UTM South, Zone 35 (24°E–30°E) |
| Horizontal accuracy (metadata-implied) | ±0.5 m |
| Vertical reference | Mean Sea Level (MSL) |
| Vertical accuracy (metadata-implied) | ±0.5 m |
| Bin size | 1 × 1 m |
| Sounding editing | Edited for bad soundings |
| Tide correction | Tide applied |
| Heave correction | Delayed heave, post-processed |
| Tidal epoch | Unknown |
| Access constraint | Restricted |
| Use constraint | Noncommercial purposes only |

### Recorded bounding coordinates

- West: 24.843889° E
- East: 24.913510° E
- South: 34.191235° S
- North: 34.144122° S

The metadata abstract describes a broader Seascapes research programme covering two shallow coastal seascapes: Swartkops Estuary to Maitlands Estuary, and Aston Bay to Oyster Bay. The coordinate bounds above are the bounds recorded in this particular metadata record; they must not be treated as the full extent of both programme areas.

### Important access and licensing finding

The metadata explicitly labels access as **Restricted** and use as **Noncommercial purposes only**. It identifies the associated XYZ file but does not provide an unrestricted public download link for the data file.

**Current FishIQ decision:** This record is valuable evidence that 1 m binned multibeam bathymetry exists in the Eastern Cape. It is not currently an approved production data source for a commercial FishIQ service. We must request written permission and commercial licensing terms from the data custodian before using, adapting, hosting, redistributing or deriving commercial products from it.

The metadata identifies the GeMaP Manager as the data contact and SAIAB as the organisation. The current SAIAB public contact channel should be used to confirm the appropriate custodian and current contact details. An old metadata contact address should not be assumed current without confirmation.

## 22.2 Relationship to the reported Algoa Bay 2022 collection

The ACEP 2022/23 report separately records that GeMaP collected more than 45 km² of new multibeam data during third-quarter 2022 surveys from RV Observer, targeting depths of 10–30 m. The report associates this work with Algoa Bay and notes that the platform's multibeam echosounder was used on RV Observer for the first time.

The 18 km² MB11_12_2022 metadata record is a specific Seascapes dataset. It must not be assumed to represent all of the >45 km² reported collection. The exact relationship between the record, the wider collection and any other survey blocks still requires confirmation from GeMaP.

The ACEP report also states that the data are the property of ACEP and that use must be acknowledged. This reinforces the need to obtain explicit permission and licence terms rather than treating a published figure or metadata file as an open commercial licence.

## 22.3 Additional Eastern Cape multibeam research – East London shelf

A 2017 University of KwaZulu-Natal MSc dissertation, *Marine geology of the East London continental shelf* by Nontuthuzo Dlamini, reports that approximately 450 km² of the wider 6,615 km² study area was mapped continuously using multibeam bathymetry.

The dissertation describes the study area as extending from Port Alfred in the south to Mazeppa Bay in the north. It reports geomorphological features including coast-parallel ridges, seafloor depressions and preserved river-valley forms. It also uses multibeam backscatter and seismic information.

This is a separate research lead from the GeMaP Algoa Bay survey. The dissertation is accessible, but no openly downloadable underlying multibeam XYZ/raster dataset or commercial reuse permission has yet been verified. The data custodian, survey source files, spatial footprint, resolution, vertical datum and licence therefore remain outstanding.

## 22.4 GeMaP platform capability – current public description

SAIAB's current public GeMaP information describes two multibeam systems:

- Teledyne Reson SeaBat 7101, associated with the Phakisa vessel in Durban.
- R2Sonic 2026, associated with the Observer vessel in Gqeberha.

SAIAB describes the platform's marine survey capability as covering depths from approximately 10 m to 700 m below sea level. These are platform capability statements, not proof that every Eastern Cape location has been surveyed to that depth or resolution.

## 22.5 Updated M1.1 conclusions

1. A concrete Eastern Cape multibeam metadata record now exists in the research register: MB11_12_2022.
2. That record documents a 1 × 1 m bin size and MSL vertical reference, with metadata-implied ±0.5 m horizontal and vertical accuracy.
3. Its tidal epoch is recorded as unknown, which must be considered in any future vertical-datum harmonisation.
4. The record is restricted and noncommercial. It cannot currently be treated as a commercially usable FishIQ dataset.
5. The ACEP report's >45 km² Algoa Bay collection is additional evidence of survey activity, but the full survey footprint and relationship to the 18 km² record remain unconfirmed.
6. The East London shelf dissertation demonstrates a further large multibeam mapping effort, but access to underlying data has not been established.
7. GEBCO remains the fallback regional baseline while survey-data permissions and actual file access are investigated.

## 22.6 Immediate follow-up actions

- Ask SAIAB / GeMaP to confirm the exact spatial footprint and file inventory for the >45 km² Algoa Bay 2022 survey.
- Ask whether MB11_12_2022.xyz can be made available for evaluation and what commercial licensing would cost.
- Ask whether processed bathymetry grids, backscatter mosaics, sound-velocity profiles and survey QA documentation are available.
- Confirm the vertical reference, tidal epoch and meaning of the metadata-implied accuracy values.
- Identify the custodian of the East London shelf multibeam dataset and request its survey footprint and access conditions.
- Continue the GEBCO regional subset download and paired TID inspection; no GEBCO raster analysis has yet been completed.

**Evidence status:** The MB11_12_2022 metadata has been read. The underlying XYZ survey data has not been obtained or analysed. The East London dissertation has been read for its reported survey extent and findings; its underlying multibeam files have not been obtained. No commercial licence has been granted or confirmed.

---

# 23. GEBCO 2026 DATA ACCESS AND USAGE REVIEW – 2 DECEMBER 2026

The official GEBCO and CEDA pages have now been inspected in more detail.

## 23.1 Verified data products and archive structure

The GEBCO 2026 global grid is published at 15 arc-second intervals and is accompanied by a separate Type Identifier (TID) grid.

The CEDA archive contains separate data branches for:

- GEBCO 2026 elevation / ice-surface grid.
- GEBCO 2026 Type Identifier grid.

Each branch contains NetCDF files and a CEDA OPeNDAP subset form. The elevation OPeNDAP form exposes the `elevation` array with latitude and longitude dimensions. The TID OPeNDAP form exposes the `tid` array with matching latitude and longitude dimensions. This confirms that the two products can be subset independently from their official archived sources.

The official GEBCO download application also supports user-defined geographic subsets and offers NetCDF, GeoTIFF and ESRI ASCII raster formats. The application instructions specify that the user selects the grid version, enters or draws a bounding box, selects the required layer(s) and format, adds them to a basket, submits the request and downloads the processed ZIP when ready.

## 23.2 Usage and safety conditions

GEBCO's current product information states that the grid is placed in the public domain and may be used free of charge, subject to its terms and disclaimer. The CEDA catalogue also lists the dataset as open access and records an Open Government Licence version 3 entry.

The official GEBCO metadata warns that the grid must not be used for navigation or any purpose relating to safety at sea. This restriction must be respected in FishIQ's map labels, user guidance and product claims.

GEBCO assumes a mean-sea-level vertical reference for the global model, but explicitly notes that some shallow-water source data may use a vertical datum other than mean sea level. This limitation is relevant when comparing GEBCO depths with local hydrographic surveys.

The TID grid is essential to FishIQ's quality assessment. Key codes include:

- 10 – singlebeam measurement.
- 11 – multibeam measurement.
- 14 – ENC sounding.
- 17 – combination of direct measurement methods.
- 40 – satellite-gravity-guided prediction.
- 41 – computer interpolation.
- 42 / 43 – chart or ENC contour-derived depth.
- 44 – mixed measured and derived sources.
- 70 – pre-generated mixed-source grid.
- 71 – unknown source.

The TID values must be read from the matching 2026 TID product, not inferred from the visual appearance of the elevation raster.

## 23.3 Download status – unchanged

The official archive paths and subset interfaces are now confirmed, but the regional files have still not been retrieved into the FishIQ working area.

The agreed extraction bounds remain:

- West: 24.0° E
- East: 29.0° E
- South: 34.9° S
- North: 31.0° S

Required outputs remain the matching GEBCO 2026 elevation and TID subsets for this exact region. No actual depth/TID statistics, source percentages, or regional raster visualisation are claimed at this stage.

## 23.4 Current decision

GEBCO 2026 remains the preferred open regional baseline candidate because it has global coverage, a corresponding source-identification grid, official subset mechanisms and public-domain/free-use terms. It is not a substitute for detailed local survey data and must not be presented as navigational information.

**Evidence status:** Official GEBCO 2026 product information, the CEDA catalogue record, the archive directory structure and both OPeNDAP subset forms have been inspected. Regional elevation and TID data have not yet been downloaded or analysed.



---

# 24. BATHYMETRY DATA DISCOVERY UPDATE – 2 DECEMBER 2026

This update records two additional source-verification results for M1.1. It does not represent receipt of either underlying survey dataset.

## 24.1 Seascapes 2022 – independent SAEOSS catalogue record

The South African Earth Observation System of Systems (SAEOSS) contains a dedicated record titled **Bathymetry data for Seascapes, December 2022**.

- DOI: [10.15493/NRF.SAIAB.20232501](https://doi.org/10.15493/NRF.SAIAB.20232501)
- Catalogue record: https://saeoss.sansa.org.za/dataset/bathymetry_data_for_seascapes_december_2022
- Dataset owner: NRF-SAIAB.
- Named point of contact: Thamsanqa Wanda, Geologist.
- Contact email recorded in the catalogue: T.Wanda@saiab.nrf.ac.za.
- Dataset lineage: combined MB11_2022 and MB12_2022 surveys.
- Recorded coverage: 18 km².
- Recorded spatial bounds: 24.843889° E to 24.913510° E; 34.191235° S to 34.144122° S.

The catalogue describes the survey as part of the ACEP Smart Zones MPA / SeaScapes 2022 work and states that it supports seabed mapping, delineation and habitat classification. This is an independent discovery route to the same specific Seascapes survey already documented in Section 22.1; it is not evidence of a second, additional 18 km² survey.

### Licence metadata discrepancy requiring clarification

The SAEOSS catalogue displays **“No License Provided”** and its underlying catalogue fields have no licence identifier. The GeMaP metadata text file inspected for MB11_12_2022 separately states **Restricted** access and **Noncommercial purposes only** use.

These statements must not be treated as equivalent. The SAEOSS catalogue field does not itself state a commercial-use prohibition or grant a commercial licence. The separate GeMaP source metadata contains restricted/noncommercial wording; its legal applicability and effect must be assessed separately rather than automatically treated as a binding condition on every possible use.

The named catalogue contact gives us a direct, record-specific route to clarify provenance, file access and the meaning of the separate metadata wording. Contact details should still be confirmed as current before relying on them for formal agreements.

## 24.2 East London shelf – further published multibeam provenance

A peer-reviewed 2023 paper, *Anomalously large marine potholes on a submerged relict shore platform: The Eastern Cape shelf of SE Africa*, provides a further technical record of high-resolution multibeam work on the Eastern Cape shelf.

The paper reports that:
- High-resolution multibeam bathymetry for the East London area to the south and Morgan Bay area to the north was collected using a Reson 7125 multibeam echosounder.
- The system was coupled to differential GPS and an Applanix POS-MV motion reference unit.
- Marine GeoSolutions Pty Ltd collected and processed the data.
- The bathymetry was resolved to a 1 × 1 m grid, with reported depth resolution of approximately 10 cm.
- The study combined multibeam bathymetry with side-scan sonar, seismic data and ROV observations.

The paper's acknowledgements thank the erstwhile Marine GeoSolutions Pty Ltd for access to the datasets and identify Doug Slogrove for data collection. “Erstwhile” is the wording used in the publication; FishIQ has not verified a current operating business or contact route for that company.

This published paper is a stronger technical source for the stated 1 m grid and approximately 10 cm depth resolution than the earlier manuscript draft, which reported a different approximate depth-resolution figure. The figures should not be blended: the 10 cm figure is attributed specifically to the published 2023 paper and its described dataset.

The paper confirms that high-resolution data were used in the research. It does not provide FishIQ with the underlying survey files or commercial reuse rights. Its acknowledgements indicate that access was arranged through the former company, so the next route is to identify the current custodian or rights holder through the paper's authors, institutional data repositories and any successor/archived project records.

Sources:
- Published article: https://www.sciencedirect.com/science/article/abs/pii/S0169555X23000934
- Author/institution record: https://pure.ulster.ac.uk/en/publications/anomalously-large-marine-potholes-on-a-submerged-relict-shore-pla/
- Related 2017 dissertation record: https://researchspace.ukzn.ac.za/items/5ee1b8b2-898f-46d0-8d26-859601f5ba31

## 24.3 OCIMS / MIMS discovery route – operational note

The current MIMS catalogue is accessible and exposes dataset records, geographic filters, licence categories and data-download workflows. The separate legacy SADCO user-guide endpoint currently reports that MIMS is offline for maintenance; this appears to concern that legacy endpoint rather than the main MIMS catalogue. OCIMS explains that its Marine Spatial Planning viewer is a discovery view and that the underlying MSP data cannot be downloaded from that viewer; access must be requested from the relevant custodian.

## 24.4 Updated actions

1. Use the SAEOSS record DOI and the named SAIAB contact to request the MB11_12_2022 XYZ file, full associated survey inventory, footprint polygons, processing products and commercial licence terms.
2. Ask SAIAB to reconcile the SAEOSS “No License Provided” field with the GeMaP source metadata's restricted/noncommercial terms.
3. Ask whether the 18 km² record is one block within the wider >45 km² 2022 Algoa Bay collection, and request the complete block-by-block footprint and file list.
4. Trace the East London/Morgan Bay multibeam data rights and present custodian through the 2023 paper's authors and institutional repositories; request the 1 m bathymetry grid, backscatter, footprint, vertical datum and permission terms.
5. Continue GEBCO 2026 regional elevation and TID extraction independently; no regional raster has yet been downloaded or analysed.

**Evidence status:** The SAEOSS metadata record and DOI have been inspected. The catalogue explicitly displays “No License Provided”; the associated resource is a metadata/catalogue record rather than a direct bathymetry-file download. The separate GeMaP source metadata contains restricted/noncommercial wording, whose legal applicability has not been determined. The 2023 publication verifies technical details and historical access provenance for East London/Morgan Bay multibeam data, but no underlying files or commercial rights have been obtained. No new depth raster analysis is claimed.


---

# 25. EASTERN CAPE MULTIBEAM CUSTODIAN ROUTE – 2 DECEMBER 2026

Further research has strengthened the route for investigating the East London–Kei Mouth multibeam data.

## 25.1 UKZN academic custodians and research supervisors

The University of KwaZulu-Natal ResearchSpace record for Nontuthuzo Dlamini's 2017 MSc dissertation, *Marine geology of the East London continental shelf*, identifies the dissertation supervisors as:
- Professor Andrew Green.
- Dr Errol Wiles.- Nonkululeko Dladla.

The dissertation preface confirms that the work was undertaken at UKZN under their supervision and that the project was funded by the National Research Foundation and the African Coelacanth Ecosystem Programme (ACEP).

This gives FishIQ a documented academic route to ask who currently holds the underlying multibeam, backscatter and seismic files, whether the files remain accessible, and which organisation controls permission for reuse. It does not prove that the supervisors personally own or can license all source data.

The dissertation repository record:
https://researchspace.ukzn.ac.za/items/5ee1b8b2-898f-46d0-8d26-859601f5ba31

A publicly listed academic contact for Professor Andrew Green appears in scientific author/member records as greena1@ukzn.ac.za. Treat this as a candidate institutional contact and verify it through UKZN before sending formal licensing or data requests.

## 25.2 Separate regional coverage lead – East London to Kei River shelf

A South African marine science conference abstract titled **“The Eastern Cape shelf: exciting new insights from multibeam bathymetry”** reports more than 500 km² of multibeam seafloor coverage spanning East London to the Kei River shelf.

The abstract describes the work as high-resolution multibeam mapping and notes that the resulting data informed scientific advice for the proposed Offshore Amathole Marine Protected Area and improvements to national habitat mapping.

This is an additional published coverage lead. It must not be added arithmetically to the approximately 450 km² figure recorded for the East London dissertation study: the geographical areas and underlying survey blocks may overlap, and the sources do not establish that they are separate, non-overlapping collections.

Conference source:
https://sancor.nrf.ac.za/Documents/SAMSS%202017%20Congress%20Book.pdf#page=254

## 25.3 Data enquiry route and questions

The first enquiry should be directed to the UKZN Marine Geology research group / Professor Andrew Green, with the specific dissertation and conference abstract referenced. The request should ask the institution to identify the present data custodian if the original files are held elsewhere.

Requested information:
1. Full survey footprint polygons and individual survey block identifiers.
2. Whether the >500 km² conference coverage and the dissertation's approximately 450 km² mapping refer to overlapping or distinct data.
3. Original multibeam soundings and processed 1 m grids, including coordinate reference system.
4. Backscatter mosaics, side-scan sonar and seismic products, where available.
5. Vertical datum, tidal corrections, sound-velocity processing and quality-control documentation.
6. Data collection and processing dates, vessel and sonar configuration.
7. Current data owner/custodian and any third-party rights.
8. Permission and pricing for commercial use in a subscription fishing-intelligence platform, including derived maps and hosted services.

**Evidence status:** The dissertation repository identifies the supervisors and funding context. The 2017 conference abstract reports more than 500 km² of coverage. These records establish an enquiry route and a further coverage lead only; no survey files, complete footprints, current custodian confirmation or commercial licence have been obtained.

---

# 26. SAEOSS LICENCE STATUS AND FISHIQ DATA-USE APPROACH – 2 DECEMBER 2026

This section clarifies FishIQ's interpretation of the Seascapes 2022 catalogue record and supersedes any earlier wording in this blueprint that treated the absence of a licence in SAEOSS as, by itself, a commercial-use prohibition or as proof that commercial use is authorised.

## 26.1 What the two records actually say

The SAEOSS catalogue record for **Bathymetry data for Seascapes, December 2022** explicitly displays **“No License Provided.”** This is not a blank or uncompleted licence field: it is an affirmative catalogue statement that SAEOSS has no licence supplied for the record. The SAEOSS entry does not itself state that commercial use is prohibited, nor does it set out a commercial-use restriction.

The separately inspected GeMaP metadata file for MB11_12_2022 states **“Restricted”** access and **“Noncommercial purposes only.”** That wording is present in the source metadata and must be accurately disclosed. Its legal scope, applicability to the particular data file and any conditions attached to access or supply have not yet been established.

The two records therefore contain different information. Neither should be silently substituted for the other.

## 26.2 FishIQ's intended use and non-ownership position

FishIQ is assessing whether it may use the underlying bathymetric measurements and/or suitable data products as inputs to its own commercial fishing-intelligence service. FishIQ is not claiming to own the source survey, to have collected the measurements, or to acquire exclusive rights in the source data.

Any use would preserve source attribution where appropriate and would not represent the original dataset as FishIQ's own survey. FishIQ's own software, analysis, predictions and independently created presentation may be separate outputs; their treatment must not imply ownership of the underlying source measurements.

## 26.3 Working assessment

For project planning, the SAEOSS entry is classified as:

**No licence provided by SAEOSS; no commercial-use prohibition stated in that catalogue record; commercial use remains under assessment.**

The absence of a supplied licence should not be rewritten as a prohibition that SAEOSS does not state. Equally, the catalogue wording alone is not treated as a positive licence, a waiver of rights, or a conclusive legal clearance. The legal position depends on the nature of the material used, the rights (if any) that subsist in it, the identity and authority of the relevant rights-holder, and any applicable terms governing access to or supply of the actual files.

The separate GeMaP noncommercial statement is a relevant issue to investigate, but its presence in metadata does not, without further analysis, settle every question about copyright in factual measurements, the scope of any rights in a compilation or processed product, or whether a contractual/access condition binds FishIQ.

## 26.4 Questions to resolve before production use

1. Is the proposed input the raw factual depth measurements, a processed XYZ file, a gridded/compiled product, a map image, or another derivative? Assess each separately.
2. Which legal rights, if any, subsist in the particular material and which acts would FishIQ perform (for example, copying, transforming, hosting, displaying or redistributing)?
3. Who supplied the “No License Provided” catalogue value, and does SAEOSS merely describe the record or have authority to grant terms on behalf of the data owner?
4. What is the source and legal effect of the GeMaP “Restricted / Noncommercial purposes only” metadata fields? Were those terms communicated or accepted as conditions of access or supply, and do they apply to the particular files FishIQ might obtain?
5. Are there other statutory, contractual, confidentiality, third-party or access restrictions applicable to the measurements or files?
6. Can the data be obtained from a source with clearly stated terms, or can the custodian confirm the permitted uses in writing?

## 26.5 Project decision and next action

FishIQ will **not classify the Seascapes dataset as commercially prohibited solely because SAEOSS says “No License Provided.”** It remains a viable candidate for investigation and potential use. FishIQ will also not record it as commercially cleared solely on the basis of that catalogue field.

The next step is to establish the provenance and access conditions of the actual data file and assess the relevant South African legal position. If production use depends on resolving the effect of the GeMaP noncommercial statement, obtain a focused opinion from a South African intellectual-property lawyer or written clarification from the competent rights-holder. This is a targeted verification step, not a presumption that the data are unavailable.

**Evidence status:** The SAEOSS catalogue field and the separate GeMaP metadata wording have both been inspected. The underlying XYZ file has not been obtained. No determination has been made that the raw measurements are protected or unprotected, that the GeMaP condition is enforceable or unenforceable, or that commercial use has been authorised or prohibited by a competent rights-holder or court.

---

# 27. SOUTH AFRICAN COPYRIGHT REVIEW – FACTUAL MEASUREMENTS, DATA COMPILATIONS AND CATALOGUE STATUS – 2 DECEMBER 2026

This review follows the SAEOSS / GeMaP Seascapes 2022 discovery. It is a preliminary research assessment, not a legal opinion.

## 27.1 SAEOSS catalogue status and what is actually available

The SAEOSS record for **Bathymetry data for Seascapes, December 2022** explicitly displays **“No License Provided.”** The underlying catalogue record has a null licence identifier and is marked not open by the catalogue's open-data indicator. It identifies NRF-SAIAB as the dataset owner and names a Geologist contact.

The record's resource entry points to a catalogue/metadata record at the SAEON catalogue, not to a direct XYZ bathymetry download. Therefore:
- The metadata is publicly discoverable.
- The catalogue has not supplied an open licence for the dataset.
- The catalogue record itself states no commercial-use prohibition.
- The actual survey file has not been obtained from SAEOSS.
- The catalogue's “not open” indicator should be read as a catalogue status resulting from the absence of an open licence identifier; it is not, by itself, evidence of a separate statutory prohibition or a direct refusal of access.

Sources:
- SAEOSS dataset record: https://saeoss.sansa.org.za/dataset/bathymetry_data_for_seascapes_december_2022
- SAEOSS resource record: https://saeoss.sansa.org.za/dataset/bathymetry_data_for_seascapes_december_2022/resource/32dcb012-58c4-48fe-a685-8be1d85582ce

## 27.2 South African Copyright Act – relevant framework

The current consolidated Copyright Act 98 of 1978 text inspected for this review is updated to 7 May 2025.

Relevant provisions include:

1. **Section 1 – literary work:** the definition includes tables and compilations, including compilations of data stored or embodied in a computer or computer-associated medium. This means a bathymetry table, XYZ file or database compilation cannot simply be assumed to fall outside copyright because it contains measurements.
2. **Section 2 – originality and material form:** copyright eligibility requires an original work, and the work must be recorded or reduced to material form. The Act does not make every collection of facts automatically protected; the relevant question includes whether the particular table or compilation meets the originality requirement.
3. **Section 22(4) – non-exclusive licences:** a non-exclusive licence may be written, oral or inferred from conduct. This provision concerns how a licence may arise; it does not state that a missing licence field automatically creates a licence.
4. **Section 23(1) – infringement:** copyright infringement requires a person other than the owner, without the owner's licence, to perform an act in South Africa that the owner has the exclusive right to perform or authorise. The relevant analysis must identify the protected work, the rights-holder, the restricted act and the conduct FishIQ proposes to undertake.

Primary/legal sources:
- Current consolidated Act (SAFLII, updated to 7 May 2025): https://www.saflii.org/za/legis/consol_act/ca1978133/
- Official Government Act page: https://www.gov.za/documents/copyright-act-16-apr-2015-0942
- Section 22 text: https://api.acts.co.za/copyright-act-1978/22_assignment_and_licences_in_respect_of_copyright.php

## 27.3 Relevant South African case-law principles

The Supreme Court of Appeal decision in **King v South African Weather Service (2008) ZASCA 143** states that merely “using” a copyright work is not itself necessarily copyright infringement. The analysis turns on whether the user performed an act reserved to the copyright owner without consent. The case also stresses that a claimant must identify the work said to be infringed and establish the statutory elements.

In **Biotech Laboratories (Pty) Ltd v Beecham Group Plc (2002) ZASCA 11**, the Supreme Court of Appeal considered originality in a compilation. The focus is on the compilation as a work, rather than assuming each individual item or component must itself be original. This is relevant because the Seascapes file may contain factual soundings while also embodying a particular processed or arranged compilation.

In **Haupt t/a Softcopy v Brewers Marketing Intelligence (Pty) Ltd (2006) ZASCA 40**, the Supreme Court of Appeal treated databases and database structures as literary works within the Act's framework, while separately considering who created and owned the relevant works. This reinforces the need to distinguish individual facts from a protected database structure or compilation.

These authorities do not determine whether the particular Seascapes XYZ file is protected. That would require examination of the actual file, its compilation/processing choices, provenance and the relevant rights-holder evidence.

## 27.4 Practical distinction for FishIQ

FishIQ must distinguish between:
- Individual depth measurements as factual observations.
- The collected XYZ table or dataset as a possible compilation.
- Processed grids, interpolated surfaces, backscatter mosaics and classifications.
- Survey maps, charts, reports and metadata descriptions.
- FishIQ's own independently developed algorithms, analysis and predictions.

The fact that a depth is a factual measurement does not automatically settle whether copying a substantial part of a recorded XYZ compilation or processed dataset engages copyright. Conversely, the Act's inclusion of data compilations does not mean every individual measurement is privately owned or that every use of a fact is prohibited.

FishIQ's proposed use must be described accurately: use source measurements as inputs to an independently developed commercial fishing-intelligence service, with attribution where appropriate, without claiming ownership of the source survey or presenting it as FishIQ's own work.

## 27.5 Current working conclusion

The research supports the following carefully limited conclusions:

- SAEOSS expressly says **“No License Provided.”**
- SAEOSS does not state a commercial-use prohibition in that catalogue record.
- The catalogue's absence of an open licence is not the same thing as an express commercial restriction.
- The catalogue field alone does not establish a positive copyright licence or conclusively resolve rights in the actual source file.
- South African law may protect an original data compilation even though its component measurements are factual.
- The separate GeMaP “Restricted / Noncommercial purposes only” metadata wording is relevant evidence, but the legal basis, scope, communication and enforceability of that condition have not yet been established.
- FishIQ does not claim ownership of the survey or its source measurements.
- The Seascapes dataset remains a viable candidate for investigation and potential commercial use; it is not classified as commercially prohibited solely because SAEOSS supplies no licence.

This is not a finding that commercial use is definitely authorised, nor a finding that it is prohibited. No actual XYZ file has been obtained, and no court or qualified South African legal adviser has determined the status of this particular dataset.

## 27.6 Next research actions

1. Obtain the actual MB11_12_2022 XYZ file or a representative sample through a legitimate access route, recording exactly what conditions, if any, are presented at the point of access.
2. Inspect the file structure and provenance to distinguish raw observations from processed/compiled products.
3. Determine whether the GeMaP metadata restriction is simply descriptive metadata, a condition of access/supply, a contract term accepted by a recipient, or a restriction imposed under another legal authority.
4. Establish whether NRF-SAIAB/ACEP owns the relevant copyright, acts as custodian only, or holds rights under an agreement with another party.
5. Investigate whether FishIQ can use individual measurements or independently derived facts without copying a protected compilation or breaching an applicable access condition.
6. Continue the GEBCO 2026 elevation/TID extraction and the independent East London multibeam custodian investigation; neither workstream should wait for this one dataset.

**Evidence status:** SAEOSS catalogue metadata and the current consolidated Act have been inspected. Relevant SCA judgments have been located and reviewed at the level of their published summaries/text. The actual Seascapes XYZ file and any access agreement have not been inspected. No legal clearance is claimed.

---

# 28. GeMaP INVENTORY AND 2027–2029 EASTERN CAPE SURVEY OPPORTUNITY – 2 DECEMBER 2026

This update records a review of the public NRF-SAIAB GeMaP bathymetry portal and the August 2026 NRF/ACEP 2027–2029 framework document.

## 28.1 Public GeMaP portal inventory

The GeMaP public bathymetry portal lists survey records with multibeam bathymetry and, for many surveys, backscatter, inertial navigation and sound-velocity-profile products.

The visible inventory includes:
- Blood Reef 2020 – 50 km².
- uMdloti Main Reef 2020 – 17 km².
- Rosie Snowball 2021 – 27 km².
- uMdloti Steep 2021 – 20 km².
- Ballito Birthday 2021 – 20 km².
- Zinkwazi Partial 2021 – 10 km².
- Several additional 2022 KZN survey blocks.
- MB11_12/2022 Seascapes – 18 km².
- ACEP Northern KZN Canyons – 200 km².

The visible portal inventory is predominantly KwaZulu-Natal. The Seascapes MB11_12/2022 record is the only clearly identified Eastern Cape / Algoa Bay survey entry in the visible list reviewed for this update. This does not prove that no other Eastern Cape GeMaP surveys exist; it means no further Eastern Cape survey block was identified in the portal inventory inspected.

Portal: https://nrfsaiab.wixsite.com/gemapocean/bathymetry

## 28.2 Updated official ACEP GeMaP capability and operating area

The NRF's **African Coelacanth Ecosystem Programme – Marine Infrastructure-Linked Funding Instrument, Framework Document (August 2026)** provides a current official description of GeMaP access for the 2027–2029 cycle.

It states that:
- GeMaP multibeam sonar is available on RV Phakisa or RV Observer.
- RV Observer survey opportunities are planned for the East London, Mossel Bay or Algoa Bay areas.
- The stated allocation is one 21-day survey period per year, subject to weather and operational availability.
- The operating limit is normally 30 nautical miles from port, with case-by-case discussion possible.
- The stated multibeam capability for RV Observer in the Eastern Cape is 15–750 m water depth.
- The framework identifies the system as Teledyne SeaBat 7101 with SBG Apogee Navsight inertial navigation, Valeport sound-velocity profiling and QPS acquisition/processing software.
- Survey design and data collection support are available through the programme; geoscience projects are expected to include a geoscientist to process data and produce final products.

The document also lists **Thami Wanda** as the GeMaP platform contact at **t.wanda@saiab.nrf.ac.za** and gives **Dr Anthony Bernard** as the infrastructure-related contact.

Source: NRF ACEP Framework Document, August 2026:
https://www.nrf.ac.za/wp-content/uploads/2026/08/African-Coelacanth-Ecosystem-Programme-Framework-2027.pdf

The 15–750 m figure is a platform capability statement, not evidence that all Eastern Cape waters in that depth range have already been surveyed. It supersedes neither the need to obtain individual survey footprints nor the need to verify each dataset's actual resolution, vertical datum and quality.

## 28.3 Practical opportunity for FishIQ

The 2027–2029 framework creates a potential route to improve Eastern Cape bathymetry coverage through collaboration with an approved research team using RV Observer and GeMaP.

Potential target areas named in the framework include:
- Algoa Bay.
- East London.
- Mossel Bay.

FishIQ could explore a research collaboration in which a suitable academic or research partner proposes a survey with a clearly defined scientific component, while FishIQ contributes a fishing-habitat or fisheries-intelligence question and helps specify useful outputs. This is a possible collaboration route, not a right to book the platform or a commercial data licence.

The framework's 2027–2029 application call had a stated applicant closing date of 25 September 2026 and a designated-authority submission deadline of 13 October 2026. The framework listed 15 December 2026 for announcements. Those deadlines have passed or are imminent as of this document date, so FishIQ should not assume that it can submit a new application in the current round. The immediate action is to discuss possible collaboration with the platform manager and identify the next suitable funding or access route.

## 28.4 Immediate follow-up

1. Contact the GeMaP platform manager using the current 2026 framework contact and ask whether the 2022 Seascapes survey files can be made available for evaluation, and what the exact access terms are.
2. Ask for the full Eastern Cape GeMaP survey inventory, including any unpublished or non-portal survey blocks.
3. Ask whether the 2027–2029 RV Observer programme has already identified survey priorities for Algoa Bay and East London.
4. Explore whether a university, SAIAB or ACEP research team could collaborate on a future survey with a relevant FishIQ research question.
5. For any new survey, request a data-management and reuse arrangement at proposal stage that explicitly addresses commercial downstream use, attribution, derived products, hosting and redistribution. Research access should not be assumed to confer commercial rights automatically.

**Evidence status:** The public GeMaP inventory and the August 2026 NRF ACEP framework have been inspected. The framework verifies a future survey access pathway and official technical capability, not the existence of additional completed survey datasets. No new bathymetry files have been received, and no commercial reuse rights have been granted.

---

# 29. MIMS / SADCO DATA ACCESS, LICENSING POLICY AND EASTERN CAPE SURVEY LEADS – 2 DECEMBER 2026

This update records a fresh review of the live MIMS catalogue, its published data policy, the SADCO access route and the South African Hydrographic Act.

## 29.1 MIMS catalogue is accessible and contains useful regional leads

The main MIMS catalogue is currently publicly accessible and lists 918 dataset records in the catalogue snapshot inspected. It offers filters by project, geographic location, instrument, licence and scientific variable. The legacy SADCO user-guide endpoint separately displays an offline-for-maintenance notice; that should not be confused with the accessible main MIMS catalogue.

MIMS is therefore a live discovery route for FishIQ. It should be searched by geographic extent and by survey/instrument terms, not just by project name.

## 29.2 Port St Johns / South Coast bathymetry-cruise record

MIMS contains a record titled **Port St Johns Conductivity Temperature Depth (CTD) and Bathymetry Survey on Algoa Voyage 198, May 2013**.

- Survey dates: 8–13 May 2013.
- Vessel/voyage: Algoa Voyage 198.
- Dataset publisher: Department of Forestry, Fisheries and the Environment (2017).
- Authors: Oceans and Coastal Research.
- Named contact in the record: Marcel van den Berg, DFFE.
- The catalogue's project group is “Port St Johns CTD and Bathymetry Survey”.
- A related raw CTD record is catalogued under the same survey and shows a CC BY-SA 4.0 licence.
- The cruise abstract describes investigation of the Port St Johns eddy and Agulhas Current mesoscale eddies.

This is a useful Eastern Cape shelf/slope survey lead, but the record inspected is principally a CTD data record. Its title and cruise name mention bathymetry; they do not prove that a usable multibeam or gridded bathymetry file is included in that particular download. FishIQ must ask DFFE whether the cruise also produced a bathymetric soundings file, trackline, swath data or gridded seabed product.

Catalogue record:
https://data.ocean.gov.za/mims/catalog/10.15493/dea.mims.26052219

The named DFFE contact should be verified as current before formal correspondence. The record does not yet establish that this is high-resolution fishing-ground bathymetry.

## 29.3 MIMS default licence policy – an important distinction from SAEOSS

The published MIMS Data Policy contains an explicit rule in section 7.2.2: **if data-provider licence information is not supplied, MIMS applies Creative Commons Attribution-ShareAlike (CC BY-SA) by default**, unless a custom or restricted licence is requested by the provider under section 7.2.3.

The policy also says:
- MIMS aims to maximise public access to nationally funded ocean and coastal data.
- External datasets may carry restrictions stipulated by their providers.
- MIMS may classify data as sensitive where copyright, law or environmental considerations require it.
- Users must accept the citation/acknowledgement statement and honour the conditions of the applied data licence before downloading.
- Data owners are the route for permission to embargoed data.

This is a concrete example of a South African data repository having an express default-licensing rule for missing provider licence information. It is **not** the SAEOSS policy and must not be transferred to the SAEOSS Seascapes record. The SAEOSS field “No License Provided” must continue to be interpreted according to SAEOSS's own record and the underlying rights/access facts, not by importing MIMS's CC BY-SA default.

The MIMS policy is particularly useful for future FishIQ data discovery: where a MIMS record has no provider-supplied licence, check whether MIMS has applied its stated CC BY-SA default to the actual record and download. A CC BY-SA licence permits commercial use subject to attribution and ShareAlike obligations; it is not equivalent to a noncommercial licence.

Sources:
- MIMS Data Policy: https://data.ocean.gov.za/documents/data-policy/
- MIMS request-data instructions: https://data.ocean.gov.za/support/request-data/
- MIMS catalogue: https://data.ocean.gov.za/mims/catalog/

## 29.4 Current Algoa Bay ocean model products using SANHO chart bathymetry

MIMS also exposes current SOMISANA products relevant to Algoa Bay:

- **SA-Southeast Hindcast V1.0** – a ten-year historical ocean-state product centred around Algoa Bay.
- **SA-Southeast Forecast V1.0** – a five-day operational forecast updated daily.

The catalogue metadata states that their CROCO model bathymetry is interpolated from digital navigation charts supplied by SANHO. The southeast model grid has variable horizontal resolution of approximately 0.5–3 km, increasing toward the coast.

These products are useful as oceanographic context and may provide a practical source of currents and water-column conditions for FishIQ. Their model bathymetry is not a replacement for raw SANHO survey soundings or high-resolution multibeam data. The model output's own licence, attribution and file-access conditions must be checked before integration.

Forecast record:
https://data.ocean.gov.za/mims/catalog/10.15493/SOMISANA.11052026

## 29.5 Hydrographic Act 35 of 2019 – scope of the copyright provision

The official South African Hydrographic Act defines hydrographic data broadly to include measurements of water depth and underwater topography. It establishes the Hydrographic Office within the South African Navy.

Section 11(1) states that copyright in nautical publications, nautical charts and other information **produced by the Hydrographic Office** vests in the State. This is an important rule for SANHO-originated products and must be considered when assessing chart-derived or Hydrographic Office-produced material.

The wording is specifically tied to information produced by the Hydrographic Office. It does not, on its face, make the State the copyright owner of every bathymetric survey conducted in South African waters, nor does it automatically transfer ownership of independent SAIAB/ACEP, university or private survey datasets to the State. Each dataset's creator, provenance, contracts and applicable rights still matter.

Section 8 concerns submission of information about navigational dangers by persons identified through Gazette notice; it is not a general rule that every private bathymetric dataset must be surrendered. Section 10 allows standards for management and access to Hydrographic Office information.

Primary source:
https://www.gov.za/documents/acts/hydrographic-act-35-2019-english-isixhosa-03-jun-2020

## 29.6 OCIMS Marine Spatial Planning viewer – access limitation

OCIMS confirms that the Marine Spatial Planning viewer consolidates data from government and partner custodians, including SANHO, the Council for Geoscience and other bodies. It explicitly states that data in that viewer cannot be downloaded through the viewer because of data agreements; users must contact each custodian individually. DFFE-custodied data may be available through its EGIS website.

This is a custodian-discovery route rather than an unrestricted download source. The viewer's data are not exhaustive.

Source:
https://ocims.environment.gov.za/MSP_process

## 29.7 Updated source priorities and next actions

1. **GeMaP / SAIAB:** request the actual MB11_12_2022 file, full Eastern Cape survey inventory and the exact legal/access basis for the separate metadata restriction.
2. **DFFE / MIMS:** ask Marcel van den Berg or the current DFFE data custodian whether Algoa Voyage 198 includes bathymetric soundings or processed bathymetry in addition to CTD data.
3. **MIMS geographic search:** search the agreed Eastern Cape bounding rectangle for all records whose station positions intersect the region, then inspect records with echo sounder, bathymetry, survey or multibeam content.
4. **SANHO:** request the relevant Algoa Bay chart/source-survey coverage, available source data, resolution, vertical datum and reuse terms. Distinguish Hydrographic Office-produced information from third-party data it may hold.
5. **SOMISANA:** inspect the SA-Southeast Hindcast and Forecast file structures, bathymetry grid and licence/attribution terms as an oceanographic context source.
6. **GEBCO:** continue to obtain the exact regional elevation and TID subsets using the official download app; no raster extraction has yet been completed.

**Evidence status:** The MIMS catalogue, the MIMS Data Policy, the DFFE data-request instructions, the Port St Johns cruise metadata, SOMISANA product metadata, OCIMS MSP information and the official Hydrographic Act have been inspected. No new raw bathymetry file has been downloaded. No survey footprint, depth grid or multibeam resolution is inferred from a cruise title alone. No additional commercial rights are claimed beyond the licence actually attached to a specific dataset record.



---

# 30. NATIONAL BIODIVERSITY ASSESSMENT: EASTERN CAPE MULTIBEAM INVENTORY AND DATA CUSTODIAN LEAD – 2 DECEMBER 2026

A closer examination of the National Biodiversity Assessment 2018 (NBA 2018), Technical Report Volume 4, has revealed a substantially stronger Eastern Cape bathymetry lead than the single GeMaP Seascapes record previously identified. The report's Table 6 lists multiple unpublished geoscience datasets and names the people or organisations that supplied them.

## 30.1 Thirteen multibeam datasets spanning Mazeppa Bay to Port Alfred

NBA 2018 Table 6 identifies an **East London multibeam collection consisting of 13 datasets spanning the mid-shelf between Mazeppa Bay and Port Alfred**. The report says these were used as baseline data to delineate reef and reef-mosaic ecosystems.

The report lists:
- Survey method: multibeam.
- Geographic description: East London; mid-shelf between Mazeppa Bay and Port Alfred.
- Number of datasets: 13.
- Listed raster filenames: `1.Overlay1.tiff` through `14.Overlay1.tiff`, with file 13 absent from the sequence.
- Source/custodian attribution in the table: unpublished data, Andrew Green.

This is a concrete named collection and a direct route to a person associated with the data, rather than a general request to an institution. The 13 datasets are not currently available as a public download through the report; the report identifies them as unpublished data.

Primary source: NBA 2018 Technical Report Volume 4, Table 6, page 60:
https://opus.sanbi.org/sanbiserver/api/core/bitstreams/d46ae1a0-6625-4381-a70e-079099bb2c20/content#page=103

## 30.2 Related ACEP Imida multibeam and seabed mapping

The same table identifies a second Eastern Cape lead:
- Area: Gxulu area, south of East London.
- Method: multibeam.
- Description: multibeam data and video surveys used to classify and delineate Gxulu Canyon and reefs into flat reef with veneer, reef mosaic and rugged-relief reef mosaic.
- Source: unpublished ACEP Imida project data, digitised by Tamsyn Livingstone.
- Listed GIS filenames: `Bathy1.shp` through `Bathy14.shp`.

The table also identifies further Eastern Cape side-scan sonar and geological interpretation layers around Southwest of Kei Mouth, Kei Mouth, Morgan's Bay and Mazeppa Bay. Some are attributed to Andrew Green and some to the ACEP Imida project. These are potentially useful habitat/substrate layers even where they are not raw bathymetry.

The ACEP Imida project overview confirms that the project undertook shelf, shelf-edge, slope and canyon surveys, including the Kei River fluvial fan and nearshore reef habitat, and used ROV dives to support mapping. This provides a project-level route to trace the survey products and their current custodians.

Sources:
- NBA 2018 Table 6, page 60: https://opus.sanbi.org/sanbiserver/api/core/bitstreams/d46ae1a0-6625-4381-a70e-079099bb2c20/content#page=103
- ACEP Imida project overview: https://www.marineprotectedareas.org.za/about

## 30.3 Relationship to the East London 450 km² multibeam study

The 2017 UKZN MSc dissertation *Marine geology of the East London continental shelf* reports that approximately **450 km²** of the wider 6,615 km² study area was continuously mapped using multibeam bathymetry. Its study region extends from Port Alfred to Mazeppa Bay, matching the broad geographic span described for the 13-dataset collection in NBA 2018.

This geographic and subject overlap makes the dissertation and the NBA table an especially strong combined lead. However, FishIQ must not assume they are independent datasets or add their area figures together. The 13 raster overlays may represent some or all of the same survey coverage, processed derivatives, or a related subset. The exact relationship requires confirmation from the data custodian.

The dissertation also reports:
- 5 × 5 m final bathymetry grid.
- Approximately 50 cm depth resolution.
- Co-registered pseudo-side-scan/backscatter products.
- Multibeam acquisition corrected for vessel motion, including heave, pitch and yaw.

These are reported study specifications, not independently inspected file properties. The source files, vertical datum, full survey footprint, processing lineage and current rights holder remain to be confirmed.

Dissertation repository record:
https://researchspace.ukzn.ac.za/items/5ee1b8b2-898f-46d0-8d26-859601f5ba31

## 30.4 Named data lead: Professor Andrew Green, UKZN

The NBA table attributes the 13 East London multibeam datasets to unpublished data supplied by Andrew Green. UKZN's current Geology discipline page lists Professor Andrew Green as Head of Discipline, and UKZN's 2021 institutional profile identifies him as Head of the Marine Geology Research Unit.

A publicly published academic correspondence address for Professor Green is **greena1@ukzn.ac.za**. This address appears in a peer-reviewed South African Journal of Science article and in an earlier ACEP programme framework. It should be checked against his current institutional profile before relying on it for formal correspondence.

This makes Professor Green the highest-priority direct contact for the East London / Mazeppa / Port Alfred collection. The request should be specific: identify the 13 TIFF overlays, confirm whether they relate to the 2017 dissertation's ~450 km² multibeam survey, request the survey footprints and source/processed files, and establish the current custodian and applicable access/reuse terms.

Sources:
- UKZN current Geology discipline listing: https://agriculture-science.ukzn.ac.za/discipline/geology/
- UKZN institutional profile: https://ndabaonline.ukzn.ac.za/StoryPrinter.aspx?id=11608
- Published academic correspondence record: https://journals.sajs.aosis.co.za/index.php/sajs/article/view/969/1372

## 30.5 Separate >500 km² Eastern Cape coverage report

A 2017 SAMSS conference abstract by Andrew Green and co-authors reports more than **500 km²** of multibeam coverage spanning East London to the Kei River shelf. This is another confirmation that substantial high-resolution survey work exists in the region.

The >500 km² abstract, the ~450 km² dissertation figure and the 13-dataset NBA inventory may describe overlapping or differently defined survey coverage. They must remain separate reported figures until their footprints and survey identifiers are reconciled. Do not sum them.

Source: SAMSS 2017 Congress Book, abstract “The Eastern Cape shelf: exciting new insights from multibeam bathymetry”:
https://sancor.nrf.ac.za/Documents/SAMSS%202017%20Congress%20Book.pdf#page=254

## 30.6 MIMS/SADCO finding: a discovery archive, but not yet a raw bathymetry source

The live MIMS catalogue was inspected. Its main catalogue is accessible and exposes filters and records for research-vessel cruises and ocean datasets. The catalogue includes a Port St Johns CTD and Bathymetry Survey record for Algoa Voyage 198 (8–13 May 2013), but the record examined is a CTD dataset; its title alone does not establish that raw bathymetric soundings or multibeam files are included.

MIMS also lists the SA-Southeast Hindcast V1.0 and Forecast V1.0 products centred on Algoa Bay. Their model bathymetry is interpolated from SANHO digital navigation charts and the southeast model grid has variable horizontal resolution of approximately 0.5–3 km. These are potentially useful for oceanographic context and model-derived depth, not substitutes for high-resolution source survey data.

Sources:
- MIMS catalogue: https://data.ocean.gov.za/mims/catalog/
- Port St Johns cruise record: https://data.ocean.gov.za/mims/catalog/10.15493/dea.mims.26052219
- SA-Southeast Forecast record: https://data.ocean.gov.za/mims/catalog/10.15493/SOMISANA.11052026

## 30.7 Priority actions arising from this discovery

1. **Professor Andrew Green / UKZN:** request the 13 TIFF overlays and the underlying survey data or a representative sample; ask for the full footprints, acquisition dates, vessel/instrument, grid resolution, vertical datum, processing history, and current data custodian.
2. Ask whether the 13 overlays correspond to the ~450 km² East London multibeam coverage in the 2017 Dlamini dissertation and/or the >500 km² SAMSS 2017 abstract.
3. Ask for the Gxulu / ACEP Imida multibeam and video products, including the `Bathy1.shp`–`Bathy14.shp` layers and any underlying bathymetric grids.
4. Ask whether the side-scan and geological interpretation layers around Kei Mouth, Morgan's Bay and Mazeppa Bay can be supplied as GIS files with metadata.
5. Establish who owns or controls each source file, whether the data are available for commercial downstream analysis, and what attribution, redistribution or derivative-product conditions apply. Do not treat the word “unpublished” as itself proving either permission or prohibition.
6. Keep the 450 km², >500 km² and 13-file coverage descriptions separate until the footprints have been reconciled.

**Evidence status:** The NBA 2018 table, UKZN dissertation repository record, SAMSS abstract, ACEP Imida project overview, and current UKZN Geology listing have been inspected. This establishes the existence of a specific unpublished Eastern Cape multibeam collection, a named academic data lead and related ACEP Imida mapping products. The actual TIFF, shapefile, XYZ, bathymetry grid and raw survey files have not yet been obtained or inspected. No resolution, vertical datum or commercial-use permission is asserted for the 13 TIFF files themselves.


---

# 31. ACEP IMIDA MULTIBEAM SURVEY FOOTPRINT, PLATFORM PROVENANCE AND CURRENT CONTACT DETAILS – 2 DECEMBER 2026

A further source review has strengthened the Eastern Cape multibeam lead and clarified the platform/data relationship.

## 31.1 Published survey footprint and acquisition history

A peer-reviewed 2020 study of rhodolith beds off the Kei River states that the ACEP Imida Frontiers surveys used a **Reson 7101 multibeam echosounder** to collect bathymetry and backscatter in 2016. Subsequent dredge sampling and ROV surveys were conducted in January and May 2017.

The study gives the survey region as between **Kayser's Beach (33.207°S, 27.613°E) and the Kei River mouth (32.635°S, 28.429°E)**. It reports 100 ROV visual surveys and 30 dredge samples across depth ranges of approximately 30–220 m and 25–214 m respectively. These are survey-programme and ground-truthing extents; they must not be interpreted as a continuous multibeam coverage polygon without the actual line plan or footprint.

This provides a geographically defined, fisheries-relevant Eastern Cape survey programme that overlaps the broader East London/Amathole region. It is separate evidence from the 13 East London mid-shelf raster datasets in the NBA inventory; the precise overlap and data lineage still need confirmation.

Source:
https://www.mdpi.com/1424-2818/12/4/125

## 31.2 ACEP GeMaP platform and data provenance

The SAIAB ACEP 2022 report contains a GeMaP section with the explicit statement: **“These data are the property of ACEP, any use must be acknowledged.”** The report also shows a processed bathymetric map with depth relative to mean sea level and identifies Dr Errol Wiles and Mr T. Eriksen as the people who generated the illustrated product.

The same report describes the GeMaP Reson SeaBat 7101 system and associated sound-velocity and navigation equipment. A separate ACEP 2021 report describes the SeaBat 7101, SBG Apogee inertial navigation, sound-velocity profiling and the data backup arrangements, including local archive and cloud storage.

This is significant provenance evidence: for GeMaP-collected data, ACEP is expressly identified in an official programme report as the property holder, and use is to be acknowledged. The statement is not, by itself, a complete commercial licence or a detailed redistribution policy. FishIQ should request the applicable ACEP data-use terms and determine whether downstream commercial analysis, derived bathymetry products, map display, hosting and redistribution are permitted.

Sources:
- ACEP Report 2022, GeMaP section: https://saiab.ac.za/wp-content/uploads/2023/02/ACEP-Report-2022_Email.pdf
- ACEP Report 2021, GeMaP section: https://saiab.ac.za/wp-content/uploads/2023/02/ACEP-Report-2021-email.pdf

## 31.3 Verified current UKZN contact details for Professor Andrew Green

The UKZN College of Agriculture, Engineering and Science **2025 Directory of Experts** lists Professor Andrew Green under coastal and marine geology, sea-level change and coastal impacts. It provides:
- Email: **greena1@ukzn.ac.za**
- Office: **031 260 7924**
- Mobile: **076 819 5632**
- Discipline: Geological Sciences, School of Agricultural, Earth and Environmental Sciences.

This is a stronger and more recent verification of the contact details than relying solely on older publication correspondence details.

Source:
https://agriculture-science.ukzn.ac.za/wp-content/uploads/2025/05/CAES-Directory-of-experts-2025.pdf

## 31.4 ACEP Imida project leadership contact

The Marine Protected Areas South Africa project overview identifies the ACEP Imida Frontiers Project as led by fisheries scientist **Sven Kerwath**, supported by **Denham Parker**. It states that the project collected linefish abundance data, conducted benthic biodiversity surveys, and mapped selected areas in the Amathole Offshore MPA, including shelf, shelf-edge, slope, canyon, Kei River fluvial fan and nearshore reef environments.

The University of Cape Town staff profile for Sven Kerwath lists:
- Email: **SvenK@daff.gov.za**
- Alternative email: **SvenKerwath@gmail.com**
- Office phone: **021 402 3017**
- Mobile: **083 991 4641**

These are published contact details, but should be checked before formal correspondence. Sven is a useful parallel contact for the Imida project history, fisheries component, survey planning and identification of project partners. For actual GeMaP data custody, ACEP/SAIAB and the platform/data managers remain the primary route.

Sources:
- Project overview: https://www.marineprotectedareas.org.za/about
- UCT staff profile: https://science.uct.ac.za/department-biological-sciences/staff-academic-staff/honorary-associate-professor-sven-kerwath

## 31.5 Updated data request strategy

FishIQ now has two complementary named routes:
1. **Professor Andrew Green / UKZN:** the 13 unpublished East London multibeam raster overlays, underlying survey collection, 2017 dissertation data and associated marine geology products.
2. **ACEP / SAIAB GeMaP and the Imida project leadership:** the 2016 Reson 7101 bathymetry/backscatter survey data between Kayser's Beach and the Kei River, associated ROV/video ground-truthing, dredge stations and processed products.

The request should seek:
- Actual bathymetry and backscatter files (XYZ, BAG, GeoTIFF, grids or other available formats).
- Survey line plans and spatial footprints.
- Acquisition dates, vessel, sonar configuration and processing software.
- Horizontal and vertical reference systems, tidal corrections and sound-velocity/motion processing.
- Grid cell size, sounding density and quality-control information.
- ROV video/station positions and any seabed classification products.
- The current data custodian and the applicable terms for commercial downstream analysis, derivative products, display, hosting and redistribution.
- Whether files can be supplied as a small evaluation sample before any wider data-access arrangement.

**Evidence status:** The published Imida study verifies the 2016 Reson 7101 bathymetry/backscatter acquisition and broad survey-programme extent. The ACEP 2022 report explicitly identifies ACEP as property holder for GeMaP data and requires acknowledgement. UKZN's 2025 directory verifies Andrew Green's current listed contact details. No underlying Imida raw bathymetry files have yet been received or inspected, and the ACEP acknowledgement statement must not be mistaken for a complete commercial-use licence.


---

# 32. GeMaP DATA-MANAGEMENT PLAN: EXPLICIT RIGHTS, EMBARGO AND COMMERCIAL-USE CONDITIONS – 2 DECEMBER 2026

A direct copy of the GeMaP Data Management Plan (DMPonline plan ID 81842), created by Errol Wiles and last modified 6 May 2022, has now been inspected. This is materially more informative than the SAEOSS metadata record alone.

## 32.1 Scope and authority of the plan

The plan is titled **ACEP Geophysics and Mapping Platform**. Its abstract says it defines the Terms of Use and Data Agreements associated with the platform, applies to all research (including Open-Call and ad hoc projects), and that the conditions are to be considered by all platform users and signed off before data acquisition.

The document also contains a project-specific section headed **ACEP SMART ZONES MPA**. It is therefore necessary to distinguish:
- The general GeMaP platform terms in the plan.
- The additional project-specific status and sharing statements for ACEP SMART ZONES MPA.
- Any separate project data agreement and originator-specific arrangements.
- Older ACEP Imida survey data collected in 2016/2017, which pre-date this 2021–2022 plan and must not automatically be assumed to have been acquired under it.

Source: GeMaP DMPonline plan:
https://abdn.dmponline.dcc.ac.uk/plans/81842/export.pdf?export%5Bquestion_headings%5D=true&phase_id=All

## 32.2 Ownership and derivatives

Section “How will you manage copyright and Intellectual Property Rights?” states that all data generated entirely or partly by the GeMaP system, or instruments incorporated into it, remain the property of NRF-SAIAB. It expressly includes outputs and derivatives from original raw and processed data. Project IP (concepts, design and related project intellectual property) remains with the originator and associated team.

This is a direct statement of the platform's stated ownership position. It does not establish ownership of unrelated third-party bathymetry merely because GeMaP may store or process it; provenance must be checked for each collection.

## 32.3 Embargo, licence and commercial-use language

The plan states:
- Data are under a three-year embargo from the last project day.
- During the embargo, access requests go through the GeMaP manager and are at the discretion of the originator.
- NRF-SAIAB may release data to third parties in consultation with the originator, where appropriate, under **CC BY-NC-SA**.
- The ACEP SMART ZONES MPA project section expressly says: **“Data may not be used for commercial gain.”**
- The data-sharing section says data are to be shared under CC BY-NC-SA terms and that a project data agreement will be drawn up for each project using the platform data, in whole or in part.

CC BY-NC-SA is a noncommercial licence. This is not merely a missing catalogue licence field. For data actually governed by this plan and the stated project agreement, commercial reuse is not permitted under the default sharing terms unless NRF-SAIAB/rightsholders grant a separate appropriate permission or licence.

The three-year embargo does not itself turn data into commercially reusable data when the embargo expires. Expiry affects the time-based access restriction; the noncommercial licence/terms remain a separate issue.

## 32.4 File formats and archive route – actionable technical discovery

The DMP identifies the actual GeMaP file workflow:
- Raw Reson 7101 multibeam files: HYPACK native `.7K`, `.HSX` and `.RAW` files.
- Raw inertial navigation data stored on the SBG Navsight unit.
- Sound-velocity profiles stored as HYPACK `.vel` files and raw SVP files.
- Processed bathymetry stored as final XYZ datasets in the HYPACK “Sort” folder.
- Final project products generated in Golden Software Surfer and stored in the “Final Surfer” folder.
- Raw and final products are to be retained indefinitely on local drives and cloud storage.
- The plan says processed products, metadata, raw and processed data are to be archived with the SAEON Open Data Platform (ODP); access is via controlled secure links and the GeMaP manager.

This gives FishIQ exact file types and the correct archive route to request. It also indicates that an XYZ point cloud may be the most practical first evaluation file, while native raw files are likely much larger and require specialised processing.

## 32.5 Application to the Eastern Cape leads

**Seascapes / RV Observer 2022:** The 2023 SAIAB/ACEP annual report says GeMaP was mobilised on RV Observer in Q3 2022, targeted depths of 10–30 m and collected more than 45 km² of new data in Algoa Bay. It identifies these data as ACEP property and says use must be acknowledged. The 18 km² MB11_12/2022 SAEOSS metadata record is a specific catalogue entry within this broader survey context, but the relationship between the 18 km² record and the >45 km² project-wide collection needs a full footprint reconciliation. Given the 2022 timing and the DMP's project-specific noncommercial terms, FishIQ should not assume the Seascapes data are commercially reusable.

**ACEP SMART ZONES MPA / KZN datasets:** The DMP expressly identifies the project, its controlled archive and noncommercial use statement. These KZN datasets are useful technical examples of GeMaP output and metadata, but are not a commercial-use shortcut for FishIQ.

**ACEP Imida 2016/2017:** The published Imida study documents a Reson 7101 multibeam survey before the DMP's 2021 start date. The 2021–2022 GeMaP plan cannot automatically be applied retroactively to that older collection. The separate ACEP 2022 report statement about GeMaP data property and acknowledgement also does not, on its own, establish the exact licence for the 2016/2017 Imida survey. The relevant acquisition agreement, funding terms, project data agreement and current rights holder must be identified.

## 32.6 Commercial strategy and next steps

1. Ask NRF-SAIAB/GeMaP whether any Eastern Cape datasets are available under a separate commercial licence, or whether a commercial-use permission can be negotiated notwithstanding the standard CC BY-NC-SA terms.
2. Ask for the exact project data agreement applying to the 2022 Seascapes survey and confirm the last project day, embargo expiry and current archive record.
3. Ask for the full >45 km² Seascapes footprint and the relationship between it and the 18 km² MB11_12/2022 catalogue record.
4. For ACEP Imida 2016/2017, ask the project investigators and SAIAB for the original acquisition agreement and project-specific data-use terms; do not assume the 2021–2022 DMP governs it.
5. Prioritise independent commercial sources in parallel: GEBCO public-domain baseline, commercial or separately licensed hydrographic surveys, and data collected by FishIQ under its own survey agreement.
6. Treat published report figures and maps as discovery evidence only; a published bathymetry image or chart is not equivalent to receiving the underlying XYZ/grid data and rights.

**Evidence status:** The complete GeMaP DMP has been inspected, including its general platform terms, ownership/derivatives section, embargo and sharing terms, specific ACEP SMART ZONES MPA statements, file formats and SAEON ODP archive workflow. The SAIAB 2023 report confirms more than 45 km² of GeMaP multibeam collection in Algoa Bay during Q3 2022 at 10–30 m depth. The legal terms for the older ACEP Imida 2016/2017 collection remain unresolved and must be assessed separately. No bathymetry files have yet been downloaded from the GeMaP archive.


---

# 33. DATA-PARTNER DEMONSTRATION STRATEGY AND INTERNATIONAL OPEN BATHYMETRY ARCHIVE – 2 DECEMBER 2026

The project strategy is to build a credible working FishIQ demonstration using data that FishIQ can independently access and lawfully use, then demonstrate to survey holders how their higher-resolution data could improve the platform. This makes the discussion with data custodians concrete: FishIQ can show an existing product, identify a known coverage gap and explain exactly what additional survey data would unlock.

## 33.1 Demonstration principle: show the product before asking for data

The demonstration should not depend on receiving restricted GeMaP or unpublished university files first. It should use:
- GEBCO 2026 regional bathymetry and its Type Identifier (TID) grid as the openly reusable baseline, with attribution and clear resolution/source-quality labels.
- A second independently sourced bathymetry layer or sounding collection, preferably from a public archive with explicit access terms, to demonstrate how additional measured soundings can complement the baseline.
- FishIQ's own processing, habitat-feature extraction, environmental overlays and prediction interface, clearly distinguishing observed source data from derived FishIQ analysis.

The demonstration should include a simple side-by-side comparison:
1. Regional GEBCO baseline, with its actual grid spacing and TID source classification.
2. Higher-detail survey or sounding sample, with its own provenance, measurement density, uncertainty and licence shown.
3. Derived seabed features and potential fishing-habitat interpretation, labelled as FishIQ analysis rather than a guaranteed fish-location result.
4. A visible data-quality/coverage indicator so a partner can see where additional multibeam coverage would materially improve confidence.

No restricted source file should be copied into the demo, and no survey image should be presented as raw data. If a partner supplies an evaluation sample, its permitted use must be agreed before integration or public demonstration.

## 33.2 International Hydrographic Organization Data Centre for Digital Bathymetry (IHO DCDB)

A promising independent archive has been identified: the **IHO Data Centre for Digital Bathymetry**, hosted by NOAA's National Centers for Environmental Information on behalf of the International Hydrographic Organization.

The archive contains contributed singlebeam and multibeam depth soundings from government, academic, industry and research vessels, as well as crowdsourced bathymetry. IHO describes contributed mariner depth data as freely shared without restrictions; NOAA/NCEI describes archived seafloor-mapping data as free to the public with no restrictions. NOAA's crowdsourced bathymetry AWS dataset has an explicit open-use statement: data may be used as desired, with attribution requested for unaltered NOAA data and no implication of NOAA endorsement.

Access routes:
- IHO DCDB: https://iho.int/en/data-centre-for-digital-bathymetry
- NOAA/NCEI DCDB archive: https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry
- NOAA bathymetry viewer: https://www.ncei.noaa.gov/maps/bathymetry/
- NOAA crowdsourced bathymetry AWS registry: https://registry.opendata.aws/noaa-dcdb-bathymetry-pds/

The DCDB archive is a strong candidate for a second independently sourced demonstration layer because it may contain individual ship soundings or survey tracks not represented at the same detail in the GEBCO grid. However, **Eastern Cape coverage has not yet been verified**. The archive must be searched spatially for the agreed test rectangle before claiming it contains relevant Gqeberha/Algoa Bay soundings. Individual contributors' metadata and any source-specific conditions should be checked before using a particular dataset.

The DCDB is not automatically equivalent to a finished high-resolution bathymetry grid. Much of its content consists of unedited soundings or track data; quality, density, vertical reference, positioning, vessel offsets and suitability for interpolation must be assessed file by file. It is a research and mapping input, not navigation data.

Primary sources:
- IHO DCDB states that it archives and shares depth data contributed by mariners freely and without restrictions: https://iho.int/en/data-centre-for-digital-bathymetry
- NOAA/NCEI describes its DCDB holdings as a public resource of primarily unedited single and multibeam soundings: https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry
- NOAA/NCEI describes archived seafloor mapping data as free to the public with no restrictions: https://www.ncei.noaa.gov/products/seafloor-mapping
- NOAA AWS open-data registry gives the crowdsourced bathymetry terms and attribution request: https://registry.opendata.aws/noaa-dcdb-bathymetry-pds/

## 33.3 Two complementary datasets for the first partner demonstration

The preferred initial comparison is:
- **Layer A – GEBCO 2026:** broad, public-domain baseline, 15 arc-second grid, with TID source information and required attribution.
- **Layer B – IHO DCDB soundings, if present in the Eastern Cape test area:** independently archived measured depth soundings or survey tracks, subject to file-level metadata and quality review.

If no useful DCDB coverage exists in Algoa Bay, the fallback is to use GEBCO for the regional baseline and a separately negotiated, clearly marked evaluation sample from UKZN or ACEP/SAIAB only after written permission for the proposed demonstration is obtained. We must not present restricted data in a public demo merely because a partner has shown it to us privately.

The two research-partner routes remain valuable:
1. UKZN / Professor Andrew Green – 13 unpublished East London multibeam raster overlays and associated survey files.
2. ACEP / SAIAB – 2016/2017 Imida multibeam and ROV products, plus the 2022 Algoa Bay GeMaP collection. The newer GeMaP terms require separate commercial-use consideration.

## 33.4 What the partner demonstration should prove

The first demo should show:
- A usable map and bathymetry layer over the Eastern Cape test region.
- A source/quality legend explaining measured, interpolated and model-derived data.
- Basic seabed terrain analysis (slope, relief, ridges, depressions and reef-like structure candidates) derived from the available grid/soundings, without overstating ecological certainty.
- Environmental context layers relevant to fishing decisions.
- A prototype species/habitat interpretation with transparent confidence and evidence labels.
- A before/after view explaining what denser multibeam coverage would add: finer terrain, more reliable reef edges, better substrate/habitat interpretation and improved spatial confidence.

The pitch is not “give us your data and we will build an app.” It is: **“Here is a working fishing-intelligence platform. This is what we can already derive from openly available information. With a permitted sample of your higher-resolution survey data, we can demonstrate the additional seabed detail and research value it unlocks, and then discuss a mutually beneficial data partnership.”**

## 33.5 Immediate technical and research actions

1. Search the IHO DCDB/NOAA viewer and extract API for soundings and survey footprints intersecting the agreed Eastern Cape test rectangle (24–29°E, 31–34.9°S).
2. Record each matching archive item, contributor, survey dates, instrument, file format, spatial density, vertical reference and access terms.
3. Download a small relevant open sample if coverage exists; inspect actual values and metadata before incorporating it.
4. Continue GEBCO 2026 elevation and TID regional extraction and validate the outputs.
5. Design the demonstration so that source layers can be switched on/off and their provenance and quality are visible.
6. Prepare partner-specific demonstration narratives for UKZN and ACEP/SAIAB, showing how each group's data could improve the existing platform.
7. Ask any potential data partner for a written, limited evaluation/demo permission before using its sample in a presentation or public prototype.

**Evidence status:** The partner-demonstration strategy is a project decision. Official GEBCO terms confirm public-domain use with attribution. IHO and NOAA/NCEI confirm that their DCDB archives provide public access to contributed soundings and describe the applicable open-access position. The existence, quantity and quality of DCDB holdings within the Eastern Cape test rectangle have not yet been verified; no second local dataset is claimed as secured. The actual demonstration application and bathymetry processing pipeline still need to be built and tested.


---

# 34. CONFIRMED NOAA MULTIBEAM DATASET IN ALGOA BAY – MV1112 (2011) – 2 DECEMBER 2026

The IHO DCDB / NOAA investigation has now identified an actual multibeam survey file collection whose recorded footprint intersects the Eastern Cape pilot region. This is a stronger result than simply finding that the global archive exists.

## 34.1 MV1112 – Agulhas Current Time-series, Leg 2

NOAA NCEI's official multibeam cruise report for **MV1112** identifies:
- Vessel: R/V Melville.
- Project: Agulhas Current Time-series (ACT), Leg 2.
- Chief scientist: Lisa Beal, University of Georgia.
- Cruise dates: 3–26 November 2011.
- Multibeam instrument: Kongsberg EM122.
- Number of multibeam files: 3.
- Number of records: 5,459.
- Total beams: 2,358,288.
- Good beams: 2,257,297 (95.72%).
- Flagged beams: 100,991 (4.28%).
- Total multibeam navigation time: 0.5255 hours.
- Recorded multibeam track length: 11.1619 km.
- Recorded footprint bounds: 25.844810°E to 26.237830°E; 33.941708°S to 33.919197°S.
- Recorded minimum and maximum water depth: 41.5608 m and 128.7923 m.

This is a real local survey footprint within the broader Algoa Bay / Eastern Cape pilot rectangle. The recorded MBES footprint is a relatively short 11.16 km track, not a bay-wide coverage area. It should be treated as a valuable local sample and technical proof-of-concept, not as complete fishing-ground coverage.

Official NOAA NCEI report:
https://www.ngdc.noaa.gov/ships/melville/MV1112_mb.html

## 34.2 Actual raw files and formats are listed

NOAA's report lists two full-resolution raw multibeam files:
- `0000_20111103_144138_melville.all.mb58.gz` – 4.44 MB.
- `0001_20111103_155105_melville.all.mb58.gz` – 74.39 MB.

Both are described as Kongsberg multibeam vendor format. The report also lists the ISO metadata file `MV1112_Multibeam.xml`.

Direct NOAA file locations:
- https://data.ngdc.noaa.gov/platforms/ocean/ships/melville/MV1112/multibeam/data/version1/MB/0000_20111103_144138_melville.all.mb58.gz
- https://data.ngdc.noaa.gov/platforms/ocean/ships/melville/MV1112/multibeam/data/version1/MB/0001_20111103_155105_melville.all.mb58.gz
- https://www.ngdc.noaa.gov/metadata/published/NOAA/NESDIS/NGDC/MGG/Multibeam/iso/xml/MV1112_Multibeam.xml

The NCEI cruise report is sufficient to verify the files' existence, reported size and format. The binary downloads have not yet been retrieved or inspected in this research environment.

## 34.3 Cruise-level context and DOI

The Rolling Deck to Repository (R2R) cruise record confirms that MV1112 sailed from Port Elizabeth, South Africa, on 3 November 2011 and ended in Durban on 26 November 2011. It identifies the project as Agulhas Current Time-series (ACT), Leg 2, and provides cruise DOI **10.7284/903822**.

R2R lists underway and processed data products including ADCP, CTD, GNSS navigation, gravimeter, gyrocompass, inertial navigation and meteorological station data. Its notice says R2R-generated processed products should be used for evaluation only; this warning relates to the R2R products and does not negate the separate existence of the NCEI raw multibeam files.

R2R cruise page:
https://www.rvdata.us/search/cruise/MV1112
Cruise DOI:
https://doi.org/10.7284/903822

## 34.4 Public-use indication and licence verification

A Data.gov catalogue record for the MV1112 multibeam collection identifies NOAA as the providing agency and displays **CC0** as the licence. The catalogue describes the cruise as multibeam data collected aboard Melville from Port Elizabeth to Durban.

This is a strong open-data indicator for the NOAA collection. Before production integration, preserve the official NCEI metadata and confirm any dataset-specific notices or contributor terms attached to the actual download. Do not assume that this NOAA cruise licence applies to other surveys or third-party datasets.

Catalogue discovery record:
https://catalog.data.gov/dataset/multibeam-collection-for-mv1112-multibeam-data-collected-aboard-melville-from-03-nov-11-to-26-n2

## 34.5 A second related NOAA survey: MV1111

NOAA NCEI also lists **MV1111**, a Kongsberg EM122 multibeam transit aboard R/V Melville from 10–31 October 2011. Its full cruise report covers a much longer route, with 843 files, 218,337 records and 9,002.834 km of total track. The cruise bounds extend to 18.795277°E at the eastern limit, so the broad cruise bounds do not themselves establish that any portion lies inside the Eastern Cape pilot area. It is a secondary lead requiring spatial inspection of the actual track or files.

Official report:
https://www.ngdc.noaa.gov/ships/melville/MV1111_mb.html

A Data.gov record for MV1111 also displays CC0 and describes the cruise as Bridgetown to Port Elizabeth:
https://catalog.data.gov/dataset/multibeam-collection-for-mv1111-multibeam-data-collected-aboard-melville-from-10-oct-11-to-31-o2

## 34.6 Significance for the FishIQ partner demonstration

The preferred independent demonstration stack can now be defined more concretely:
- **Regional layer:** GEBCO 2026 elevation and TID, openly reusable with attribution.
- **Local measured sample:** NOAA NCEI MV1112 raw Kongsberg EM122 multibeam files, subject to confirming the downloaded metadata and processing the raw files.
- **FishIQ layer:** derived terrain and relief analysis, source/quality display and environmental/species-habitat interpretation.

This creates a credible demonstration of the difference between a regional gridded baseline and a local, directly measured multibeam track. It is particularly useful for a partner presentation: FishIQ can show the real value of high-resolution survey data without first using restricted GeMaP or unpublished UKZN data.

The local MV1112 footprint is narrow and likely insufficient by itself for broad fishing-ground prediction. It can demonstrate the processing pipeline, not the full product's coverage or predictive accuracy.

## 34.7 Next technical steps

1. Obtain the two NOAA MV1112 raw files and ISO metadata.
2. Confirm the exact sounding positions, depth values, coordinate reference, vertical reference, corrections and file coverage from the metadata and raw records.
3. Determine whether the two raw files cover the full 11.16 km reported track or only portions of it.
4. Process a small sample with a compatible Kongsberg .all reader (e.g. QPS/Qimera, CARIS, MB-System or an appropriate open-source reader) and export XYZ or a gridded surface.
5. Compare the actual measured soundings with GEBCO 2026 at matching locations; do not assume agreement or infer accuracy until values are checked.
6. Search the NOAA multibeam and hydrographic sounding catalogues using the exact Eastern Cape rectangle, then inspect every matching survey footprint rather than relying on whole-cruise bounds.
7. Keep the UKZN and ACEP partner routes active: the NOAA sample is a demonstration foundation, while partner data could provide the much larger, finer-scale coverage FishIQ ultimately needs.

**Evidence status:** The official NCEI MV1112 cruise report has been inspected and confirms the local multibeam instrument, survey statistics, geographic bounds, depths and exact raw file names/sizes. The R2R cruise record and DOI have been inspected. A Data.gov catalogue record displays CC0 for the MV1112 collection. The binary raw files have not yet been downloaded, parsed or independently validated, and no processed FishIQ bathymetry surface has yet been created. The MV1111 cruise is only a secondary candidate; local overlap has not been demonstrated.


---

# 35. MV1112 RAW-DATA ACCESS AND PROCESSING CHECK – 2 DECEMBER 2026

## 35.1 Rechecked the official NCEI cruise report

The official NOAA NCEI page was opened directly and its page content inspected. It confirms the MV1112 cruise details and the exact two raw-file download links:
https://www.ngdc.noaa.gov/ships/melville/MV1112_mb.html

Important reconciliation item: the report's summary says **3 files** in the multibeam collection, but its visible “Full Resolution Bathymetry as collected (raw)” table lists **2 raw .all.mb58.gz files** (4.44 MB and 74.39 MB). Do not assume these counts refer to the same file category. The third item may be represented elsewhere in the archive or may be a reporting/category distinction; this remains unresolved and should be checked against the directory listing / metadata before declaring the raw archive complete.

## 35.2 Raw-file retrieval attempt

A direct retrieval attempt for the first NOAA raw file from the data.ngdc.noaa.gov host failed in the current research runtime. This is an access/retrieval limitation in this session, not evidence that NOAA's file is missing or unavailable to the public. The NCEI cruise page still exposes the two file links and reported sizes.

No raw file has been saved locally, decompressed or parsed. No depth points or XYZ export have been produced. The next attempt should use the official page's download links or an alternate NOAA distribution endpoint, and retain checksums and original metadata.

## 35.3 Format and processing implications

NOAA's current NCEI submission guidance confirms that its multibeam archive primarily stores raw, as-collected files in vendor-specific formats such as `.all`, `.s7k` and `.xse`. It notes that supplemental sound-speed profiles, tides, vessel offsets and cruise reports are useful ancillary material, and that processed products may also be archived. NCEI's processing pipeline relies heavily on MB-System; data in unsupported formats may require contacting the archive manager.

Official guidance:
https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry/submitting-marine-geophysical-data

The MV1112 files are described as Kongsberg vendor format, so a successful download is only the first step. We still need a compatible reader and supporting corrections/ancillary data before treating extracted soundings as analysis-ready. The cruise report's good-beam percentage is a collection-level summary, not a substitute for inspecting individual soundings and processing history.

## 35.4 Revised immediate work sequence

1. Resolve the “3 files” summary versus “2 raw files” table discrepancy using the XML metadata and archive directory listing.
2. Retrieve the raw files and XML metadata through an accessible NOAA route.
3. Identify any available navigation, sound-speed, tide, vessel-offset and processing documentation.
4. Parse the raw files with a compatible Kongsberg/MB-System workflow and export a small sounding sample.
5. Confirm coordinate and vertical references from metadata and file contents; do not infer a vertical datum from the cruise report alone.
6. Compare only validated soundings against GEBCO 2026 at collocated positions.
7. Record any missing corrections or processing uncertainty in the FishIQ source-quality legend.

**Evidence status:** NCEI report page and its two raw-file entries were directly inspected. NCEI's current format guidance was inspected. One direct download attempt from the NOAA data host failed in this runtime. There is still no local binary file, parsed sounding, verified vertical datum, XYZ sample or GEBCO comparison. The raw-file count discrepancy is now explicitly tracked rather than silently assumed away.


---

# 36. NOAA MV1112 DOWNLOAD ROUTE RECHECK AND FILE-COUNT RECONCILIATION – 2 DECEMBER 2026

## 36.1 Official NCEI page inspected directly

The live NOAA NCEI cruise report was opened and its page content and link targets inspected:
https://www.ngdc.noaa.gov/ships/melville/MV1112_mb.html

The page confirms:
- Three files in the cruise-level multibeam summary.
- Two files in the visible “Full Resolution Bathymetry as collected (raw)” table.
- One separate ISO metadata link, `MV1112_Multibeam.xml`.
- Raw file links point to the NOAA `data.ngdc.noaa.gov` archive host.
- The page lists the NCEI contact `mb.info@noaa.gov`.

The two raw file links are explicit page links, not filenames inferred from a third-party catalogue. The link targets were followed, but the web retrieval layer reported that the binary host was not accessible. A direct download attempt from the current container also failed. The ISO XML link similarly could not be retrieved through the current web/container route.

## 36.2 File-count discrepancy – current interpretation

The report's “Number of Files: 3” is a cruise-level statistic, while the raw-file table explicitly says “2” and lists two raw bathymetry files. The report separately lists one metadata XML file. It is possible the summary count refers to a different internal count or collection grouping; it is not safe to assume that the two raw files plus XML explain the three. The discrepancy remains open until the archive directory or metadata is obtained.

The project must therefore describe the raw data as **two raw files explicitly listed by NCEI**, with a separate unresolved cruise-summary count of three. Do not say that all three raw files have been located.

## 36.3 Alternative retrieval route

Because both raw links resolve to the NOAA data archive host but are inaccessible from this runtime, the next retrieval route is to use the NCEI data custodian contact shown on the report page and request:
1. The two listed `.all.mb58.gz` files.
2. The `MV1112_Multibeam.xml` ISO metadata.
3. A directory inventory or explanation of the cruise-level three-file count.
4. Any associated sound-speed profiles, navigation, tide, vessel-offset, patch-test and processing documentation.
5. Confirmation of the dataset's applicable reuse terms and the CC0 catalogue designation.

This is a targeted request for already-identified public archive objects, not a request for restricted third-party data. No email has been sent by this project workflow.

## 36.4 Processing constraints retained

NCEI's submission guidance confirms the archive primarily retains raw multibeam data in vendor-specific formats and accepts supplemental sound-speed, tide and vessel-offset information:
https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry/submitting-marine-geophysical-data

Accordingly, no soundings should be treated as analysis-ready until:
- Raw data integrity and completeness are checked.
- A compatible reader parses the Kongsberg format.
- Navigation, sound velocity, motion, offsets and other applied corrections are understood.
- Horizontal and vertical reference information is established from the metadata and data, not guessed.
- Any filtering and gridding steps are documented and reproducible.

**Evidence status:** The live NCEI page and its file links were inspected. Both raw file links and the XML metadata link were inaccessible through the current retrieval tools; a direct container download also failed. The NCEI format guidance was inspected. No binary files, XML metadata, checksums, extracted soundings, verified vertical datum or GEBCO comparison have been obtained. The data custodian request is the next reliable path; it has not yet been sent.


---

# 37. MV1112 ISO METADATA REVIEW – VERTICAL REFERENCE AND DATA QUALITY – 3 DECEMBER 2026

## 37.1 Metadata identity and collection context

The user supplied the full NOAA ISO 19115-2 collection-level metadata XML for MV1112. The supplied document identifies:

- File identifier: `gov.noaa.ngdc.mgg.multibeam:MV1112_Multibeam`.
- Metadata UUID: `a1c20448-ad33-486c-9e4f-ddcc0c0a2f72`.
- Metadata timestamp: 17 November 2021.
- Metadata hierarchy: series / “Multibeam Collection Level Metadata”.
- Cruise: MV1112, Agulhas Current Time-series (ACT), Leg 2.
- Vessel: R/V Melville.
- Chief scientist / principal investigator: Lisa Beal, University of Georgia.
- Instrument: Kongsberg EM122 multibeam sonar.
- Cruise dates: 3–26 November 2011; Port Elizabeth to Durban.
- Horizontal CRS: WGS 84, EPSG:4326.
- Purpose: make high-resolution bathymetry available for research and Earth-science analysis.

This is collection-level metadata, not a processed bathymetry grid, XYZ sounding export or substitute for inspecting the raw vendor files.

## 37.2 Geographic coverage

The supplied XML reports the following cruise metadata bounds:

- West: 25.8448113°E.
- East: 26.2378298°E.
- South: 33.94170735°S.
- North: 33.91919645°S.

These are the metadata bounding coordinates for the reported track/collection. A bounding rectangle does not establish continuous multibeam swath coverage throughout that rectangle; actual sounding positions and swath geometry must be extracted from the raw files.

## 37.3 Vertical reference discrepancy – unresolved

The XML contains two different vertical-reference indications:

1. The explicit vertical reference declaration states **“Vertical Datum: Unknown.”**
2. The vertical extent references EPSG:5715 and describes it as **“msl depth in meters,”** with depth bounds -128.7923 to -41.5608.

These statements are not sufficient to establish which vertical reference applies to the raw MV1112 soundings or whether the EPSG:5715 reference applies only to the metadata extent representation. Do not silently resolve this conflict by assuming the soundings are referenced to mean sea level.

Required follow-up with NOAA/NCEI:
- Confirm the vertical datum/reference actually used for the raw EM122 soundings.
- Explain the EPSG:5715 vertical-extent reference alongside the explicit “Unknown” datum statement.
- Identify any tide, sound-speed, motion, heave, draft, waterline or other corrections applied before archival.
- Confirm whether additional processing or ancillary records are available to establish the final vertical reference.

Contact details in the supplied metadata:
- NOAA NCEI: `ncei.info@noaa.gov`.
- Multibeam archive manager: `mb.info@noaa.gov`.
- Telephone: `303-497-5414`, Boulder, Colorado.

No request has yet been sent.

## 37.4 Raw-data quality and navigation warning

The supplied metadata explicitly describes the archived multibeam data as raw and not having undergone NOAA QA/QC. It warns that the data are preliminary and should be used with caution; NOAA provides no warranty for errors or omissions, and users are responsible for evaluating suitability and consequences of use.

The metadata also explicitly says the collection is **not suitable for navigation** and directs navigation users to NOAA NOS nautical charts.

FishIQ must therefore:
- Treat the collection-level good-beam statistics in the cruise report as summary context only, not proof that every sounding is reliable.
- Inspect raw-file integrity, navigation, beam flags, sound velocity, motion, vessel offsets and available correction history.
- Document all filtering, coordinate conversion and gridding steps.
- Keep the dataset clearly marked as research/mapping input and never use or present it as navigation or safety-at-sea information.

## 37.5 Raw inventory and format questions

The supplied XML references an archive directory:
https://data.ngdc.noaa.gov/platforms/ocean/ships/melville/MV1112/multibeam/data/version1/MB/

It identifies the Kongsberg multibeam vendor format as `MBF_EM710RAW`, while the NCEI cruise report lists the two raw files with names ending `.all.mb58.gz` and identifies the installed instrument as EM122. This format-label difference should be clarified against the actual raw file headers and archive documentation; do not assume the metadata format label precisely describes the file extension or sensor configuration.

The cruise report's summary count of three multibeam files and its visible table of two raw files remains unresolved. The XML, directory inventory and custodian confirmation should be used to reconcile the count. No third raw file is currently confirmed.

## 37.6 Access, reuse and citation

The supplied XML says most electronic downloads are free, while fees may apply to custom orders, certification, analog copies or physical media. It does not itself declare a CC0 or other explicit open licence.

A separate Data.gov catalogue record for MV1112 displays CC0 (documented in Section 34). Retain this distinction: the catalogue's CC0 label is a strong open-use indicator, while the supplied NOAA ISO metadata chiefly gives access, citation, liability and data-quality information. Before production release, preserve both records and confirm any dataset-specific reuse notices or contributor terms.

The supplied metadata requests citation to Rolling Deck to Repository (R2R) (2011), the collection title, NOAA NCEI, its URL and access date. The cruise DOI already identified in Section 34 is 10.7284/903822.

## 37.7 Current evidence status and next actions

**Evidence status:** The complete XML text was supplied directly by the user and reviewed in conversation. Its identifiers, instrument, horizontal CRS, spatial bounds, vertical-reference statements, raw-data disclaimer, not-for-navigation warning, contacts and archive link are recorded here as claims from that supplied metadata. The XML binary has not been independently downloaded or validated in the research runtime. The two raw files have not been parsed, and no verified sounding extraction, vertical-datum determination, XYZ surface or GEBCO comparison exists.

Next:
1. Ask NOAA/NCEI to resolve the vertical-reference inconsistency and file-count/format questions.
2. Obtain or verify the archive directory inventory and XML file directly.
3. Validate the raw files and parse soundings using a compatible Kongsberg reader.
4. Establish the actual horizontal/vertical references and correction history before comparing soundings with GEBCO 2026.
5. Preserve raw provenance, licence/access evidence and processing logs in the demo's source-quality record.


---

# 38. EPSG:5715 DEFINITION VERIFIED AND GEBCO SUBSET ROUTE RECONFIRMED – 3 DECEMBER 2026

## 38.1 EPSG:5715 is definitively an MSL-depth vertical CRS

A current EPSG registry mirror was consulted for code **5715**. It defines the vertical coordinate reference system as **MSL depth**, in metres, with a downward-positive depth axis and Mean Sea Level datum. Its remarks warn that this is a generic approximation not tied to a particular location or epoch, and advise using a locally/temporally specific datum where available.

Reference:
https://epsg.io/5715

This confirms the meaning of the code used in the supplied MV1112 XML's vertical-extent field. It does **not** resolve the XML's separate explicit declaration “Vertical Datum: Unknown,” nor prove that the raw soundings themselves use EPSG:5715. The discrepancy is now narrowed to a specific question: is EPSG:5715 intended to describe the dataset's actual soundings/extent, or was it assigned only to the metadata vertical extent despite the datum being unknown?

NOAA confirmation is still required before assigning MSL to the raw soundings.

## 38.2 GEBCO 2026 regional extraction route reconfirmed

The official GEBCO 2026 data product page confirms:
- 15 arc-second global grid.
- Accompanying TID grid showing source-data type.
- User-defined area downloads through the GEBCO download application.
- NetCDF, GeoTIFF and Esri ASCII formats for user-defined subsets.
- Public-domain use free of charge, subject to GEBCO conditions and attribution.
- GEBCO grids assimilate heterogeneous source data assuming Mean Sea Level, but some shallow-water source areas may contain a different vertical datum.

Official references:
- GEBCO gridded bathymetry and user-defined downloads: https://www.gebco.net/data-products/gridded-bathymetry-data
- GEBCO_2026 technical details and terms: https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2026-grid
- Current download application and workflow: https://download.gebco.net/

The download app workflow is to select GEBCO 2026, define the bounding box, choose layers and formats, add subsets to the basket and submit to generate the downloadable ZIP. Elevation and TID should be requested together for the same Eastern Cape bounds so each cell's depth and source category can be examined in tandem.

## 38.3 Current next action

The next technical milestone remains obtaining and inspecting a regional GEBCO 2026 elevation + TID subset for the agreed Eastern Cape bounds (24.0–29.0°E, 31.0–34.9°S). No subset file has yet been downloaded or analysed in this workflow. The official application route is confirmed, but actual extraction remains outstanding.

**Evidence status:** EPSG:5715's published definition and the official GEBCO 2026 download, grid, TID and terms pages were inspected on 3 December 2026. This external reference confirms the code's generic MSL-depth meaning but does not establish MV1112 raw sounding datum. GEBCO regional extraction remains pending.


---

# 39. NOAA RAW MULTIBEAM FORMAT AND GEBCO TID INTERPRETATION VERIFIED – 3 DECEMBER 2026

## 39.1 NOAA archive format guidance

NOAA NCEI's current “Submitting Marine Geophysical Data” guidance confirms that its multibeam archive primarily holds raw, as-collected vendor-specific files (including `.all`, `.s7k` and `.xse`) and may also hold supplemental sound-speed profiles, tide records, vessel offsets, cruise reports, processed products and other supporting files. NOAA states that its multibeam data management pipeline relies heavily on MB-System; unsupported formats may be archived but not discoverable through the web viewer, and access may require a request to `mb.info@noaa.gov`.

Official source:
https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry/submitting-marine-geophysical-data

A NOAA-linked processing utility repository, `noaa-ocs-hydrography/esd_process`, documents that NCEI's `.mb58.gz` / `.mb59.gz` archive files correspond to current Kongsberg multibeam `.all` format and describes an automated workflow that downloads them, processes them with Kluster and exports BAG or other GDAL-format outputs.

Reference:
https://github.com/noaa-ocs-hydrography/esd_process

This materially supports the interpretation that the MV1112 `.all.mb58.gz` files are compressed Kongsberg raw multibeam files, despite the XML's separate `MBF_EM710RAW` format label. It does not prove the exact sensor-specific file contents or processing history; inspect headers and metadata after file access.

## 39.2 GEBCO TID meaning confirmed from current official documentation

GEBCO's current TID page confirms the source categories, including:
- 10 – singlebeam direct measurement.
- 11 – multibeam direct measurement.
- 13 – isolated sounding.
- 14 – ENC sounding.
- 17 – combination of direct measurement methods.
- 40 – prediction based on satellite-derived gravity.
- 41 – computer-algorithm interpolation.
- 42 / 43 – bathymetric contours from charts / ENCs.
- 44 – mixed measured and derived sources, with interpolation guided by satellite-derived gravity.
- 70 – pre-generated mixed-source grid.
- 71 – unknown source.
- 72 – steering points used to constrain a grid in areas of poor coverage.

Official reference:
https://www.gebco.net/gebco-tid-grid

FishIQ should retain original TID codes and provide a plain-language legend. In particular, a cell carrying TID 40, 41, 44 or 70 must not be represented as a directly measured multibeam cell. TID describes the GEBCO cell's source category; it is not by itself a complete accuracy estimate, survey date or uncertainty value.

## 39.3 MV1111 raw inventory detail

NOAA's live MV1111 report lists a cruise-level total of 843 files but its visible raw-file table shows only the first listed file, `0000_20111010_153935_melville.all.mb58.gz`, with a note indicating 840 files in the raw category. The cruise spans 10–31 October 2011 and the report's broad bounds extend to 18.795277°E, but those cruise-level bounds still do not demonstrate local Eastern Cape track overlap.

Official report:
https://www.ngdc.noaa.gov/ships/melville/MV1111_mb.html

MV1111 remains a candidate for spatial track inspection, not confirmed Eastern Cape coverage. Any inventory work must distinguish cruise summary counts from the number of file rows visible on the report page.

## 39.4 Current processing sequence

1. Obtain the complete MV1112 raw archive and ancillary files.
2. Verify gzip integrity and preserve checksums.
3. Read the Kongsberg raw records with a compatible MB-System / Kluster or other validated reader.
4. Inspect navigation, beam flags, sound-speed information, vessel offsets and any motion/tide corrections.
5. Establish raw and processed horizontal/vertical references with NOAA clarification.
6. Export soundings and/or a documented processed surface.
7. Compare collocated validated measurements against GEBCO 2026 elevation and TID.
8. Keep source class, processing lineage and uncertainty visible in the FishIQ prototype.

**Evidence status:** NOAA NCEI format guidance, the NOAA-linked processing repository and GEBCO's official TID definitions were inspected on 3 December 2026. The format relationship is documented, but the MV1112 raw files remain unparsed; no bathymetry surface or sounding comparison has been generated.


---

# 40. NOAA GLOBAL MULTIBEAM FOOTPRINT SERVICE AND DATA-ACCESS STATUS – 3 DECEMBER 2026

## 40.1 A queryable global survey-footprint layer is available

NOAA NCEI's ArcGIS REST directory exposes a global polygon feature layer named **Multibeam Footprints**:
https://gis.ngdc.noaa.gov/arcgis/rest/services/multibeam_footprints/MapServer/0

The service metadata confirms:
- Geometry: polygon footprints, not just cruise-level bounding rectangles.
- Coordinate reference: WGS 84 / EPSG:4326.
- Query formats: JSON, GeoJSON and PBF.
- Maximum record count: 2,000 per response.
- Spatial and attribute queries are supported.
- Relevant attributes include NCEI_ID, SURVEY_ID, PLATFORM, SOURCE, CHIEF_SCIENTIST, INSTRUMENT, START_TIME, END_TIME, SURVEY_YEAR, DOWNLOAD_URL and SURVEY_AND_VERSION.

This is a more suitable discovery source for the Eastern Cape coverage search than relying on cruise report bounding boxes. The next query should spatially intersect the actual polygon footprints with the agreed test rectangle (24–29°E, 31–34.9°S), then inspect each matching record's metadata and download route.

**Important limitation:** The layer definition and available fields have been inspected, but the actual spatial query has not returned records in this research session. No additional local survey is claimed from this discovery alone.

Layer metadata:
https://gis.ngdc.noaa.gov/arcgis/rest/services/multibeam_footprints/MapServer/0

## 40.2 NCEI's Bathymetric Data Viewer supports spatial extraction

The current NOAA Bathymetric Data Viewer documents:
- Multibeam survey tracklines and footprints.
- Dataset-type filtering.
- NOS hydrographic survey outlines and products.
- Singlebeam survey tracklines and sounding density.
- Crowdsourced bathymetry.
- Digital elevation model footprints.
- Selection by geographic geometry.
- Data orders clipped to a selected geographic area, or whole-survey extraction when selecting survey features.

The viewer's documentation distinguishes a geometry-based extract (only data inside the selected area) from selecting a survey feature (the whole survey). This is useful for requesting only the Eastern Cape test area and limiting unnecessary data volume.

Viewer:
https://www.ncei.noaa.gov/maps/bathymetry/

Current viewer documentation reports version 2.1.1, updated 23 November 2026.

## 40.3 NCEI cloud migration affects current availability

NOAA's current Bathymetry product page carries a notice that NCEI is moving data and applications to the cloud. It warns of temporary portal and folder unavailability, delayed archival, slower update cycles and delayed order processing.

This is relevant to the earlier failed raw-file and metadata retrieval attempts. Those failures should not be interpreted as evidence that the MV1112 files are missing or that the archive is permanently unavailable.

Product notice:
https://www.ncei.noaa.gov/products/bathymetry

## 40.4 Next discovery sequence

1. Query the NCEI polygon footprint service for actual intersections with the Eastern Cape test rectangle.
2. Retrieve all matching survey identifiers and download/metadata URLs.
3. Prioritise footprints near Algoa Bay, Gqeberha, Jeffreys Bay, Port Alfred and East London.
4. Check whether MV1112 is represented by a polygon and whether its shape agrees with the cruise report's track bounds.
5. Inspect MV1111 only by its actual footprint, not its full-cruise bounding rectangle.
6. Use the Bathymetric Data Viewer geometry extraction for relevant open records where available.
7. Record archive outages and failed retrievals separately from dataset absence.

**Evidence status:** NOAA's footprint layer schema, geometry type, spatial reference and queryable attributes were inspected. The Bathymetric Data Viewer extraction workflow and the current NCEI cloud-migration warning were inspected. The Eastern Cape footprint query itself remains outstanding; no new survey intersection or downloadable dataset is yet verified.

---

# 41. NOAA SINGLEBEAM TRACKLINE ARCHIVE AS A SECONDARY EASTERN CAPE DATA ROUTE – 3 DECEMBER 2026

## 41.1 A separate global archive covers underway singlebeam bathymetry

NOAA NCEI's Marine Trackline Geophysical database is distinct from its multibeam bathymetry archive. It contains singlebeam bathymetry, magnetics, gravity and seismic observations collected during marine cruises from 1939 onward, from US and international institutions, universities and government agencies.

Official references:
- https://www.ncei.noaa.gov/products/marine-trackline-geophysical-data
- https://www.ngdc.noaa.gov/mgg/gdas/

The archive provides geographic-area search, plus filters for survey year, institution, platform, survey name, date added and data type. It is therefore a useful parallel route for discovering older ship tracks and depth soundings that would not appear in the multibeam-footprint layer.

## 41.2 Data can be exported as clipped XYZ or MGD77T

NOAA's trackline request workflow documents:
- MGD77T tab-delimited output containing date, time, latitude, longitude and singlebeam bathymetry, alongside other geophysical observations and navigation.
- XYZ tab-delimited output, where X is longitude, Y is latitude and Z is the selected data value.
- Bathymetric corrected depth in metres and uncorrected depth in metres as selectable depth fields.
- A "Data in Area" request option, allowing output to be clipped to the selected geographic boundary rather than downloading complete surveys.

Request workflow and format guidance:
https://www.ngdc.noaa.gov/trackline/request/

The MGD77T documentation is linked from NOAA's request page:
https://www.ngdc.noaa.gov/mgg/dat/geodas/docs/mgd77.pdf

This offers a potentially simpler route to a small second source for the FishIQ pilot than processing another vendor-specific multibeam raw archive. It does not, however, guarantee that suitable singlebeam observations exist inside the Eastern Cape test rectangle.

## 41.3 Keep singlebeam and multibeam evidence separate

Singlebeam trackline soundings are sparse measurements along vessel tracks. They must not be presented as a continuous high-resolution seabed surface or as equivalent to multibeam coverage. FishIQ should preserve the source type, survey identity, observation time, depth field, navigation and any available quality flags. Any interpolation or gridding must be labelled as a FishIQ-derived product and accompanied by appropriate uncertainty and sampling-density information.

The singlebeam archive's existence and export formats are verified. An actual spatial search of the Eastern Cape test rectangle, matching survey identifiers, data availability and download have not yet been verified. No local singlebeam dataset is claimed at this stage.

## 41.4 Next actions

1. Search the NOAA Trackline Geophysical viewer using the Eastern Cape pilot rectangle (24–29°E, 31–34.9°S).
2. Filter results to bathymetry and inspect each survey's identifier, platform, institution, dates and available depth fields.
3. Request a small clipped XYZ or MGD77T sample for any relevant survey.
4. Validate coordinates, depth sign, units, time, navigation quality and vertical reference before comparison with GEBCO.
5. Keep singlebeam observations as an independent source layer, not a substitute for detailed multibeam coverage.

**Evidence status:** NOAA's official product description, search dimensions, export formats and clipped-area request workflow were inspected on 3 December 2026. The Eastern Cape spatial search and any local data download remain outstanding.

---

# 42. SCREENING ADDITIONAL NOAA MULTIBEAM CRUISES AGAINST THE EASTERN CAPE TEST AREA – 3 DECEMBER 2026

## 42.1 Why port names and cruise titles are not enough

The NOAA multibeam catalogue contains several cruises whose titles mention Cape Town or South African ports. A port-to-port description does not establish that multibeam soundings were collected inside the Eastern Cape pilot rectangle (24–29°E, 31–34.9°S). The metadata's survey trackline bounds and, ultimately, the actual footprint or navigation track must be checked.

## 42.2 Candidate records screened by published cruise bounds

The following additional records were checked:

| Cruise | Published bounds / route information | Eastern Cape pilot result |
|---|---|---|
| MV1111 (2011) | NOAA cruise report easternmost longitude 18.795277°E | Excluded from the 24–29°E pilot rectangle; earlier candidate status is superseded by this bounds check |
| MV1102 (2011) | Metadata east bound 18.3757712°E | Excluded; east of the published trackline bounds is still west of the pilot rectangle |
| MV1204 (2012) | Metadata east bound 18.2358656°E | Excluded |
| RB-20-02 (2020) | Metadata east bound 17.6833738°E | Excluded |
| MV1202 (2012) | Bounds 19.4385048–25.3349174°E and 35.47510515–40.03592385°S | Excluded by latitude; its published northern limit is south of the pilot rectangle's southern edge (-34.9°) |
| VANC06MV (2003) | Metadata bounds 124.799878–144.580663°E and 2.03568–13.95989°N, despite a Cape Town-to-Cape Town title | Excluded by the published coordinates; the title/bounds discrepancy should not be silently reconciled |
| SOJN04MV (1997) | Metadata reports the same Pacific bounds as VANC06MV, despite a Cape Town-to-Fremantle title | Excluded by the published coordinates; the metadata discrepancy remains unresolved |
| EQT190013 (2019) | Bounds 18.204916–103.82182°E and 34.97322°S–6.133663°N; Singapore-to-Cape Town route | Bounding rectangle intersects the pilot rectangle, but is far too broad to prove actual track or swath overlap; retain as an unresolved footprint-query candidate |

Sources:
- MV1111 report: https://www.ngdc.noaa.gov/ships/melville/MV1111_mb.html
- MV1102 metadata: https://data.noaa.gov/metaview/page?header=none&view=getDataView&xml=NOAA%2FNESDIS%2FNGDC%2FMGG%2FMultibeam%2Fiso%2Fxml%2FMV1102_Multibeam.xml
- MV1204 metadata: https://data.noaa.gov/metaview/page?header=none&view=getDataView&xml=NOAA%2FNESDIS%2FNGDC%2FMGG%2FMultibeam%2Fiso%2Fxml%2FMV1204_Multibeam.xml
- RB-20-02 metadata: https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.multibeam%3ARB-20-02_Multibeam/html
- MV1202 metadata and cruise report: https://data.noaa.gov/metaview/page?header=none&view=getDataView&xml=NOAA%2FNESDIS%2FNGDC%2FMGG%2FMultibeam%2Fiso%2Fxml%2FMV1202_Multibeam.xml and https://www.ngdc.noaa.gov/ships/melville/MV1202_mb.html
- VANC06MV metadata: https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.multibeam%3AVANC06MV_Multibeam/html
- SOJN04MV metadata: https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.multibeam%3ASOJN04MV_Multibeam/html
- EQT190013 metadata and cruise report: https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.multibeam%3AEQT190013_Multibeam/html and https://www.ngdc.noaa.gov/ships/fugro_equator/EQT190013_mb.html

## 42.3 What this screening changes

- MV1111 should no longer be described as a plausible Eastern Cape pilot overlap based only on its broad cruise itinerary. Its published eastern bound is 18.795277°E, west of the pilot rectangle.
- MV1202 is an interesting Agulhas Mixing multibeam cruise, but its published bounds place it south of the current Eastern Cape test rectangle. It may be relevant to a separate southern-ocean or broader Agulhas research area, not the initial Gqeberha pilot.
- EQT190013 is not a confirmed local dataset. Its large bounding rectangle only justifies checking the actual track/footprint.
- Cape Town route labels can be misleading: the VANC06MV and SOJN04MV catalogue records publish coordinates in the Pacific. Their published spatial metadata, not their titles, must govern screening until NOAA resolves the discrepancy.

## 42.4 Remaining NOAA footprint work

1. Obtain the actual polygon or navigation geometry for EQT190013 and determine whether it intersects the Eastern Cape rectangle.
2. Check VANC08MV, MV1203 and other Cape Town-labelled cruises using their numeric spatial bounds and actual footprints; do not infer coverage from port names.
3. Complete the NOAA multibeam polygon feature-layer spatial query.
4. Search the separate singlebeam trackline archive for the same rectangle.
5. Keep MV1112 as the confirmed local NOAA multibeam example already documented in Section 34; this screening has not produced a second confirmed local survey.

**Evidence status:** The listed cruise reports and metadata records were inspected on 3 December 2026. The bounds-based exclusions and unresolved EQT190013 candidate are documented. Actual polygon intersections for the remaining candidates, including EQT190013, are still outstanding.

---

# 43. NOAA BATHYMETRY VIEWER AND TRACKLINE SERVICE: PRACTICAL EXTRACTION DETAILS – 3 DECEMBER 2026

## 43.1 The viewer combines several distinct data layers

NOAA's current Bathymetric Data Viewer documentation identifies separate layers for:
- Multibeam bathymetric survey footprints.
- Multibeam bathymetry mosaic and tiled shaded-relief visualisation.
- Single-beam bathymetric survey tracklines.
- Single-beam trackline bathymetry density.
- NOAA National Ocean Service (NOS) hydrographic survey outlines and products.
- Bathymetric Attributed Grid (BAG) shaded relief and image services.

These layers must not be conflated. A singlebeam trackline is a sparse observation route; a multibeam footprint represents swath coverage; a BAG or gridded mosaic is a processed surface/product. FishIQ's source register and map legend should preserve those distinctions.

Viewer documentation:
https://www.ncei.noaa.gov/maps/bathymetry/?layers=multibeam

## 43.2 Geometry extraction can limit an order to the pilot area

The viewer documentation explains two different selection behaviours:
- Selecting a geographic area with the geometry-selection tools creates an order for data inside the drawn area.
- Selecting survey features through the layer-filter controls creates an order for the entire selected survey.

For FishIQ's Eastern Cape pilot, geometry-based extraction is preferable when only a small regional sample is needed. This avoids requesting an entire cruise where the survey extends far beyond the pilot rectangle.

## 43.3 NOAA's singlebeam XYZ depth sign is negative

The Trackline request help confirms that XYZ output uses longitude as X, latitude as Y and the selected data value as Z. Coordinates are decimal degrees and depths are metres, but the XYZ depth values are negative. The MGD77T format carries the underlying time-position and geophysical records.

FishIQ ingestion must explicitly normalise depth sign and retain the original source value. Never infer sign from a file extension or silently mix positive-down and negative-down conventions. Record units, selected depth field (corrected or uncorrected), time, navigation and any quality information.

Request help:
https://www.ngdc.noaa.gov/trackline/request/

## 43.4 Raw multibeam files are not GIS-ready surfaces

NOAA explains that raw multibeam vendor files generally cannot be opened directly in common GIS software. Its AutoGrid service can generate a NetCDF grid for a selected area; NOAA also lists MB-System, CARIS and Fledermaus as examples of specialist raw-data readers.

This suggests two possible pilot paths:
1. Request a clipped processed grid from NOAA's available map/extraction workflow, if a suitable local survey/product exists.
2. Obtain raw vendor files and process them with a compatible bathymetric processing workflow, preserving ancillary sound-speed, motion, tide and vessel information.

A NetCDF export is not automatically equivalent to a fully validated hydrographic surface. FishIQ must still inspect its metadata, cell size, vertical reference, processing lineage and quality limitations.

Official reference:
https://www.ngdc.noaa.gov/mgg/bathymetry/multibeam/

## 43.5 Archive access statement and limitations

NOAA's Seafloor Mapping page describes NCEI/IHO DCDB archived depth data as free to the public with no restrictions. Individual records can nevertheless contain dataset-specific use/liability notices, citation requirements, raw-data warnings or contributor information. FishIQ should retain the exact record-level metadata and cite the provider rather than treating a general archive statement as a substitute for checking each dataset.

Official reference:
https://www.ncei.noaa.gov/products/seafloor-mapping

The same page currently warns that the cloud migration is affecting portals, interactive maps and data folders. Access delays must be recorded separately from data absence.

## 43.6 Current status

Verified on 3 December 2026:
- The viewer's multibeam, singlebeam, NOS and gridded-product layers are documented.
- Geometry-based extraction and whole-survey selection behave differently.
- Singlebeam XYZ depth values are negative metres.
- NOAA documents AutoGrid as a route to GIS-readable NetCDF grids from multibeam data.
- NOAA's archive-level public-access statement and current migration warning have been recorded.

Still outstanding:
- Successful spatial query of Eastern Cape multibeam polygons and singlebeam tracks.
- Identification of a second confirmed local survey beyond MV1112.
- Actual clipped NOAA grid or sounding download.
- Validation of any downloaded product's cell size, vertical datum, processing history and quality.
- GEBCO 2026 elevation and TID regional extraction and comparison.

**Evidence status:** NOAA NCEI's current Bathymetric Data Viewer, Trackline request help, multibeam archive guidance and Seafloor Mapping page were inspected on 3 December 2026. No local survey or processed grid is claimed by this documentation update.

---

# 44. NOAA SINGLEBEAM ARCHIVE DISCOVERY LIMITATION AND DIRECT-REQUEST FALLBACK – 3 DECEMBER 2026

## 44.1 A map search does not expose every archived singlebeam dataset

NOAA NCEI's submission guidance clarifies that its singlebeam database primarily contains processed singlebeam bathymetry observations. NCEI can also ingest raw singlebeam data, but the data are discoverable through the Trackline Geophysical Data Viewer only when associated navigation is supplied.

Navigation must either:
- Be provided in a separate folder within the singlebeam archive structure; or
- Be supplied from the same cruise's multibeam database, if multibeam data were also collected.

If raw singlebeam data have no associated navigation, NOAA says they may still be archived but will not appear in the public discovery portals. Such data are accessible only by request to the Trackline team.

Official guidance:
https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry/submitting-marine-geophysical-data

## 44.2 Supported singlebeam submission formats

NOAA prefers M77T for singlebeam data. Other accepted formats for data or navigation include:
- GeoJSON.
- GeoCSV.
- ASCII 2CSV / tab-delimited, accompanied by format documentation.

The archive's M77T record structure carries time, position and geophysical observations, including bathymetry. Survey-level metadata remains necessary because coordinate reference systems and other conventions vary across the historical collection.

## 44.3 Implication for the Eastern Cape search

A negative result in the public trackline viewer cannot prove that no NOAA-held singlebeam data exist in the pilot area. It proves only that no matching discoverable track was returned under the search conditions.

The search therefore needs two paths:
1. Public spatial search for discoverable singlebeam bathymetry and associated navigation.
2. A targeted enquiry to NOAA's Trackline team asking whether any archived but undiscoverable raw singlebeam records or historic South African survey submissions cover the Eastern Cape rectangle.

Contact:
- trackline.info@noaa.gov

The request should specify the pilot rectangle (24–29°E, 31–34.9°S), request survey identifiers and date ranges, and ask whether archived raw singlebeam data without navigation exist for that region. It should also ask for any available processed soundings, navigation files, metadata, depth conventions, vertical references and dataset-specific reuse conditions.

## 44.4 Evidence status and limitations

NOAA's official submission guidance was inspected on 3 December 2026. The discoverability rule, direct-request route and accepted formats are verified. No Eastern Cape singlebeam dataset has yet been identified or downloaded. The contact enquiry has not been sent.

This limitation must be reflected in FishIQ's source register: distinguish **no result in public viewer** from **no data held by archive**.

---

# 45. GEBCO SUBSET WORKFLOW AND NOAA AREA-EXTRACT ROUTES – 3 DECEMBER 2026

## 45.1 GEBCO 2026 user-defined area workflow reconfirmed

The current GEBCO download application supports user-defined area subsets in NetCDF, data GeoTIFF and Esri ASCII raster formats. The workflow is:
1. Select GEBCO 2026.
2. Enter the agreed Eastern Cape bounding box: west 24.0°E, east 29.0°E, south 34.9°S, north 31.0°S.
3. Select both the elevation Grid and the matching TID Grid.
4. Select a suitable common format, preferably GeoTIFF for the initial GIS inspection.
5. Add both products to the basket and submit the subset request.
6. Retrieve the ZIP when processing completes.

Official application and instructions:
https://download.gebco.net/
https://www.gebco.net/data-products/gridded-bathymetry-data

The GEBCO 2026 grid is 15 arc-second, pixel-centre registered, with elevation in metres. The matching TID grid identifies the source-data category. The TID is provenance information, not a complete accuracy or uncertainty measure.

## 45.2 NOAA area-specific bathymetry extraction

NOAA's Bathymetric Data Viewer provides a separate Grid Extract function. It allows a user to choose a supported dataset and enter a bounding rectangle in decimal degrees, then download the selected grid as GeoTIFF. The viewer currently describes GeoTIFF as its supported extract format.

This creates a second route to obtain NOAA-archived gridded bathymetry for the pilot area, where an appropriate dataset is available. It does not guarantee that the selected grid contains high-resolution local survey coverage; dataset identity, resolution, source lineage, vertical reference and spatial coverage must be checked before use.

Viewer:
https://www.ncei.noaa.gov/maps/bathymetry/

## 45.3 Correct NOAA contacts for archive enquiries

NOAA NCEI's official contact guidance distinguishes:
- Trackline Geophysics / singlebeam bathymetry: trackline.info@noaa.gov
- Multibeam and crowdsourced bathymetry: mb.info@noaa.gov
- General archive questions: ncei.info@noaa.gov

The targeted Eastern Cape singlebeam enquiry should go to the Trackline team. A separate MV1112 multibeam raw-file or processing question should go to the Multibeam team if needed.

Official contact guidance:
https://www.ncei.noaa.gov/products/contribute-marine-geological-geophysical-data

## 45.4 Work status

The GEBCO and NOAA extraction workflows and relevant archive contacts are verified from official documentation. No subset or NOAA grid extract has yet been generated or downloaded. No actual elevation/TID cells or NOAA grid values have been inspected. The next data-processing milestone remains obtaining both GEBCO layers for the agreed test rectangle, then inspecting their dimensions, CRS, cell size, nodata, elevation range and TID distribution together.

---

# 46. GEMap SEASCAPES COVERAGE RECONCILIATION – 3 DECEMBER 2026

## 46.1 A second official report confirms the broader survey campaign

The SAIAB 2023 Annual Research Report states that GeMaP was mobilised aboard SMCRI's R/V Observer in Q3 2022, targeting depths of approximately 10–30 m, and collected more than 45 km² of new data. The report places this campaign in the context of Algoa Bay and says the new multibeam data could be coupled with the bay's existing biological research and marine spatial planning.

The ACEP 2023 report independently repeats the >45 km² figure and describes multibeam surveys off Algoa Bay and St Francis for the SAIAB/SAFON Seascapes project.

Sources:
https://saiab.ac.za/wp-content/uploads/2023/08/SAIAB-Annual-Report-2023-webpage.pdf
https://saiab.ac.za/wp-content/uploads/2023/10/ACEP-REPORT-2023-email_webpage.pdf

## 46.2 The public 18 km² metadata footprint does not reconcile with the wider campaign

The SAEOSS record for “Bathymetry data for Seascapes, December 2022” reports an 18 km² dataset combined from MB11_2022 and MB12_2022. Its published polygon is:
- West 24.843889°E
- East 24.913510°E
- South 34.191235°S
- North 34.144122°S

This is a specific footprint near Cape St Francis, not a polygon covering the entire >45 km² campaign described in the annual reports. The SAEOSS record's project description refers to two broader seascapes: Swartkops Estuary to Maitlands Estuary, and Aston Bay to Oyster Bay. Those project-area descriptions must not be mistaken for the footprint of the 18 km² dataset.

The available evidence therefore supports a distinction between:
1. A published 18 km² Seascapes dataset record with a defined Cape St Francis-area polygon; and
2. A wider 2022 GeMaP campaign reported as >45 km², including Algoa Bay and St Francis work, whose complete survey footprints and dataset inventory have not yet been located.

Do not treat the 18 km² record as the complete >45 km² collection, and do not add the two area figures together.

## 46.3 Important technical details from the ACEP report

The ACEP 2023 report includes a GeMaP bathymetry figure and describes:
- WGS-84 ellipsoid.
- UTM Zone 36S coordinates in metres.
- Depth relative to mean sea level.
- A displayed depth range of approximately -4 m to -40 m.
- A map scale extending to 2,000 m.

These are reported figure annotations, not a substitute for the underlying data metadata or a full specification for every survey line. They are useful leads for requesting the correct source products and processing records.

The report's figure also says the GeMaP data are ACEP property and use must be acknowledged. The separate GeMaP Data Management Plan and project-specific agreements still need to be reviewed for the exact access and commercial-use terms applicable to each dataset.

## 46.4 Revised request target

A data request to NRF-SAIAB / GeMaP should ask for:
- The complete list of MB11_2022 and MB12_2022 survey files and whether they are the same products represented by the 18 km² SAEOSS record.
- The complete >45 km² Q3 2022 Observer survey inventory and GIS footprint polygons, separated into Algoa Bay and St Francis survey blocks.
- The raw soundings, processed XYZ, final grids and backscatter products for each block, where releasable.
- The survey-line dates, vessel/instrument configuration, sound-velocity profiles, motion/heave and tide corrections, horizontal and vertical reference, cell size, quality-control notes and processing lineage.
- The applicable project-specific data agreement and current terms for research, commercial analysis, derived products, display and redistribution.
- Whether a small demonstration sample can be licensed for commercial evaluation by FishIQ.

The public metadata contact is Thamsanqa Wanda, Geologist, NRF-SAIAB. The SAEOSS catalogue lists T.Wanda@saiab.nrf.ac.za.

## 46.5 Evidence status

The >45 km² campaign statement, 18 km² dataset record and its polygon, and the report's figure annotations have been independently located in official SAIAB/ACEP and SAEOSS sources. The complete >45 km² footprint, underlying XYZ/grid files, relationship between the 18 km² record and the wider campaign, and commercial-use permission remain unresolved. No GeMaP data have been downloaded or used in FishIQ.

---

# 47. DE WET SOUTH AFRICAN CONTINENTAL-SHELF BATHYMETRY – 3 DECEMBER 2026

## 47.1 A substantial second-source candidate identified

A public download route has been identified for the georeferenced shelf-bathymetry dataset associated with Willem Myburgh de Wet's 2013 MSc thesis, *Bathymetry of the South African Continental Shelf*.

The work compiled approximately seven million singlebeam echo-sounding observations collected by the Fisheries Division of the then Department of Agriculture, Forestry and Fisheries (DAFF), using the government research vessels F.R.S. Africana II and F.R.S. Algoa. The resulting shelf dataset spans from the Orange River mouth to Kosi Bay. The thesis describes the source data as digital singlebeam soundings, manually screened and corrected, then gridded by kriging into a digital terrain model.

Primary records:
- OpenUCT thesis record: https://open.uct.ac.za/items/0d1addec-5771-4fb3-8200-3d7409145dbe
- 2013 thesis handle: http://hdl.handle.net/11427/28970
- 2021 peer-reviewed paper: https://doi.org/10.1007/s00367-021-00701-y
- Author/supervisor's bathymetry download page: https://www.johnscompton.com/maps/

The supervisor's page describes a georeferenced shelf-bathymetry ZIP of approximately 28 MB and links it as the downloadable dataset:
https://johnscompton.com/wp-content/uploads/2023/08/willem-de-wet-bathymetry-of-southern-africa-continental-shelf-copy.zip

This is a concrete acquisition lead, but the ZIP has not yet been downloaded, inspected or validated. Its exact raster dimensions, grid spacing, CRS, vertical datum, nodata handling and internal component files remain unknown.

## 47.2 Eastern Cape suitability and limitations

The dataset covers the southern and eastern continental shelf in general, but the published work explicitly warns that East Coast survey-track density and bathymetric resolution are lower than on the West and South coasts. The thesis likewise says the East Coast margin is less detailed because fewer research campaigns were conducted there.

The 2021 paper divides the southern East Coast from Port Alfred to Scottburgh and identifies the Algoa Bay transition between the South Coast and East Coast margins. The paper's regional maps use 10 m contour intervals for depths shallower than 500 m; this is map contour spacing, not the raster cell size.

The source is therefore a useful independent national-scale comparison layer for GEBCO, but it must not be presented as high-resolution local multibeam coverage. Its actual value around Gqeberha, Algoa Bay and the wider Eastern Cape can only be assessed after inspecting the georeferenced file and its underlying coverage.

## 47.3 Processing lineage and provenance

The 2021 paper describes the underlying singlebeam observations as collected during routine demersal fish-stock assessment cruises. Soundings were recorded at approximately one-minute intervals along survey tracks. The published processing workflow included:
1. Exporting digital singlebeam observations to CSV.
2. Removing erroneous values.
3. Inspecting individual track profiles for spurious depths.
4. Checking geographic positions and removing irregularities; the paper reports that 7% of singlebeam observations were removed during these checks.
5. Producing a corrected bathymetric dataset and DTM using kriging.
6. Generating shaded-relief and map products.

The published paper reports 127 F.R.S. Africana II surveys from 1991–2011 and 102 F.R.S. Algoa surveys from 1993–2005. The paper also states that the deep-water area adjacent to the shelf was supplemented with ETOPO1 satellite-altimetry-derived bathymetry. FishIQ must preserve this mixed-source distinction and must not label the complete published surface as direct measured soundings.

## 47.4 Rights and commercial-use status

The OpenUCT record contains an item-specific **Non-Exclusive Distribution License**. Its text grants OpenUCT rights to reproduce and distribute the submitted thesis and preserve it in different formats. It does not, by itself, grant FishIQ a general commercial reuse licence for the thesis or the underlying bathymetry dataset.

The separate 28 MB ZIP is offered for download from the supervisor's website, but no explicit licence for commercial reuse was located on that download page. The fact that a file can be downloaded is not a substitute for verifying the rights attached to the dataset. The original observations were collected by DAFF vessels, while the published compilation and processing were carried out by the thesis author; the relevant rights and conditions for each layer or product need to be confirmed with the author and/or the responsible data custodian.

OpenUCT licence text:
https://open.uct.ac.za/server/api/core/bitstreams/e7731e3e-ec4f-495b-85b0-2ce724d689c4/content

The 2021 paper is published by Springer under an exclusive licence, which must not be confused with permission to redistribute its figures, maps or underlying source data.

## 47.5 Recommended acquisition and verification steps

The next request to Willem de Wet and John Compton should seek:
- Confirmation that the 28 MB ZIP is the georeferenced DTM derived from the 2013 thesis and whether it includes the underlying point soundings or only a gridded surface.
- The full raster/point-data specification: grid spacing, CRS, vertical datum, depth sign convention, units, source boundaries, nodata and interpolation/blanking masks.
- A separate coverage footprint or source-track layer, especially around Algoa Bay and the Eastern Cape.
- Confirmation of whether the original DAFF singlebeam observations can be accessed and whether the 2013 compilation may be reused commercially in FishIQ.
- Any attribution, redistribution, derivative-product or commercial-use conditions.
- Whether a newer or more complete version exists.

Potential contact details published with the research:
- Willem Myburgh de Wet: willemdewet@yahoo.co.uk
- John S. Compton: contact route via https://www.johnscompton.com/contact/

## 47.6 Demonstration role and current status

If the ZIP's terms permit the intended use and its coverage is adequate, this dataset could provide the second independent demonstration layer alongside GEBCO 2026:
- GEBCO 2026: global 15-arc-second baseline with TID provenance.
- de Wet/DAFF shelf DTM: South African national shelf compilation derived primarily from measured singlebeam survey tracks, with ETOPO1 supplementation offshore.

The comparison would demonstrate the difference between a global baseline and a national compilation built from vessel soundings. It would not demonstrate multibeam-level detail, and the de Wet surface must not be represented as a continuous high-resolution survey.

**Evidence status:** the thesis, peer-reviewed paper, source-vessel history, processing description, download page and download link have been verified. The ZIP has not been retrieved or analysed; local coverage, raster resolution, vertical reference and commercial permission remain unverified. No de Wet data have been integrated into FishIQ.

---

# 48. DFFE NATIONAL ENVIRONMENTAL INFORMATION REPOSITORY – BATHYMETRY SERVICE – 3 DECEMBER 2026

## 48.1 Official South African feature service located

The Department of Forestry, Fisheries and the Environment's National Environmental Information Repository (NDIR) exposes an ArcGIS REST map service named OC/NDIR_Nat_Env. Its layer 1 is named Bathymetry:

https://paca.environment.gov.za/par/rest/services/OC/NDIR_Nat_Env/MapServer/1

The layer is a polyline feature layer in a South Africa-centred Albers Equal Area projection based on WGS 84. Its schema includes:
- Depth (double).
- valdco (string; display field).
- verdat (vertical datum text).
- recdat and sordat (date-like text fields).
- inform, ninfom, txtdsc, ntxtds, recind and sorind (information/source-reference fields).
- Shape_Length.

The published renderer shows depth values -100 and -500. This strongly suggests that the service is intended to depict bathymetric depth lines/contours, rather than raw survey tracks or point soundings. The service schema and renderer were inspected, but no feature records or metadata descriptions were successfully retrieved in this research pass. The exact source lineage, contour-generation method, vertical datum values and licensing therefore remain unverified.

This is a useful official cartographic/reference layer and a possible route to source citations. It is not evidence that the underlying soundings or gridded bathymetry are downloadable from this service.

The ArcGIS ItemInfo endpoint was also inspected. It returns the title “Bathymetry”, but its snippet, summary, accessInformation, description, licenseInfo, catalogPath, URL, tags and type fields are blank in the exposed item metadata. This means the service's own ItemInfo response does not currently supply a usable source citation or explicit licence statement. The blank licence field must not be treated as a commercial-use grant; the service owner should be asked for the layer's source lineage, attribution requirements and reuse terms before external publication.


## 48.2 Relevance to FishIQ

The service may help FishIQ:
- Compare broad 100 m and 500 m depth structure with GEBCO and other regional sources.
- Identify the DFFE's source-reference fields and potentially trace the underlying chart or survey source.
- Add an official South African reference overlay to internal research maps, subject to service terms and appropriate attribution.

Before production use, obtain the service item metadata and query actual features intersecting the pilot bounds. Inspect the returned verdat, sorind, recind, inform and ninfom values, and confirm whether the layer is based on SANHO charts, other surveys, or a compilation.

## 48.3 de Wet dataset – confirmed East Coast limitation

The 2013 OpenUCT thesis and the 2021 peer-reviewed paper both explicitly state that the East Coast is less detailed because fewer DAFF research campaigns covered it. The 2021 paper further says that ship-track coverage is much less dense on the East Coast than on the West and South coasts.

The national dataset remains useful as a broad comparison surface, but this limitation is especially important for FishIQ's Eastern Cape pilot. Do not assume the seven million observations are evenly distributed, and do not infer a local cell size or effective resolution from the national map's contour interval.

The paper documents 127 F.R.S. Africana II surveys (1991–2011) and 102 F.R.S. Algoa surveys (1993–2005), with singlebeam observations recorded at approximately one-minute intervals along individual survey tracks. It describes manual editing and kriging to produce the final DTM. Seven percent of the singlebeam points were removed during position and profile quality checks.

Primary evidence:
- OpenUCT thesis record and abstract: https://open.uct.ac.za/items/0d1addec-5771-4fb3-8200-3d7409145dbe/full
- De Wet & Compton (2021): https://doi.org/10.1007/s00367-021-00701-y

## 48.4 Revised source priorities and evidence status

The DFFE service is now an additional official reference lead, not a replacement for obtaining the de Wet ZIP or the underlying DAFF soundings. The priority remains:
1. Obtain and inspect the de Wet georeferenced ZIP and establish its exact Eastern Cape coverage and technical metadata.
2. Retrieve the DFFE Bathymetry layer's actual feature records and source metadata for the Eastern Cape.
3. Trace any source references to SANHO charts, survey identifiers or underlying datasets.
4. Compare all available layers with GEBCO elevation and TID, preserving each source's provenance and resolution limits.

**Evidence status:** the DFFE Bathymetry service endpoint, geometry type, projection, fields and displayed depth classes have been verified. A spatial query of actual Eastern Cape features did not complete; no DFFE feature geometry or source records have been inspected. The de Wet ZIP remains undownloaded and unanalyzed. No new bathymetry source is yet ready for FishIQ integration.

---

# 49. PORT ELIZABETH TNPA MULTIBEAM SURVEY AND EASTERN CAPE SOURCE INVENTORY – 3 DECEMBER 2026

## 49.1 A recent, technically specified Gqeberha multibeam survey located

A publicly accessible Transnet National Ports Authority tender document contains the complete report for a hydrographic survey at the Port of Port Elizabeth (Gqeberha), dated 9–10 June 2024. The survey was conducted by Seashadow Survey Solutions for Stefstocks Marine, for TNPA's tanker berth reinstatement work.

The report says the survey covered the turning circle and channel area at the tanker berth, to check current bathymetry and possible debris hazards. It explicitly lists supporting deliverables as PDF plots/charts, XYZ datasets, DXF/DWG drawings and Google Earth KMZ files.

Public tender document, Annexure A:
https://publishedetenders.blob.core.windows.net/publishedetenderscontainer/72102/Section%202%20TNPA_2024_07_0002_72102_Scope%20of%20Works%20Reinstating%20Operations%20Tanker%20Berth.pdf

## 49.2 Survey equipment, positioning and vertical reference

The report identifies:
- NORBIT iWBMS multibeam echosounder.
- Applanix WaveMaster II GNSS/INS.
- NORBIT AML sound-velocity profiler, with regular water-column profiles applied.
- RTK/NTRIP corrections used for real-time vertical observations/tidal correction.
- WGS 84 / UTM Zone 35S, EPSG:32735.
- Vertical reference stated as Land Levelling Datum (LLD), also called mean sea level (MSL), with SA 2010 geoid model specified for the coordinate setup.
- A portable vessel-of-opportunity installation with surveyed offsets.
- Beamworx NavAQ and AutoClean for acquisition, processing and QA/QC.

The report describes benchmark checks, GNSS position checks, vertical datum verification, GAMS alignment, patch testing and sound-velocity profiles. It states that the survey exceeded IHO Exclusive Order confidence levels in its summary, while its reported survey classification table specifies IHO Special Order (a=0.25 m, b=0.0075). This apparent wording/classification inconsistency should be clarified with the surveyor rather than repeating the stronger claim as a verified classification.

## 49.3 Coverage and grid detail

The survey operations summary records:
- Survey dates: 9–10 June 2024.
- 17,440 line metres sailed.
- Approximately 2 hours 33 minutes of acquisition time, excluding mobilisation, setup and transit.
- A processed cell size of 0.50 m.
- 971,451 filled cells in the reported statistics.

This is genuinely high-resolution multibeam information, but the footprint is confined to the tanker berth turning-circle/channel area. It is not a bay-wide Algoa Bay dataset and must not be portrayed as such.

## 49.4 Acquisition route and permissions

The report appears inside a publicly accessible TNPA procurement/tender document. The public report's existence does not establish that its underlying XYZ, CAD, KMZ or processed grid files are openly licensed for commercial reuse.

The tender contents identify Annexure A as the Bathymetric Survey, and the report names the client and contractor. The next request should be directed to TNPA as client/data custodian and Seashadow Survey Solutions as survey producer, asking whether the supporting XYZ and 0.5 m grid can be supplied for commercial evaluation, and under what terms. Request the actual survey boundary, point density, grid export, raw or cleaned soundings where available, uncertainty/quality layers, tide/vertical datum details, and written permission for use in a commercial fishing-intelligence application.

This small dataset could nevertheless be a valuable local technical demonstration sample if permission is granted: it would allow FishIQ to show the difference between a 15-arc-second global baseline and a 0.5 m port-scale multibeam surface. It must be labelled as a port engineering survey, not a fishing-ground or reef survey.

## 49.5 Other Eastern Cape leads confirmed by the National Biodiversity Assessment

The 2018 National Biodiversity Assessment (NBA) Technical Report Volume 4 provides a useful source inventory and confirms several independent Eastern Cape datasets:

- **East London shelf:** 13 multibeam TIFF datasets (filenames 1.Overlay1.tiff through 14.Overlay1.tiff, with number 13 absent), spanning the mid-shelf between Mazeppa Bay and Port Alfred. The report attributes them to unpublished data from Andrew Green.
- **Gxulu / Chalumna Canyon, south of East London:** ACEP Imida multibeam and video survey products, represented in the NBA inventory by Bathy1.shp through Bathy14.shp and digitised by Tamsyn Livingstone.
- **Port Elizabeth / Summerstrand:** Council for Geoscience side-scan sonar layer Summerstrand_SSS.shp, classifying gravel, rock and sand. This is seabed classification, not a bathymetric grid.
- **Kingklip Ridge, off Cape St Francis:** singlebeam bathymetry from the 2016 ACEP Deep Secrets cruise, used to map a ridge on the slope between Port Elizabeth and Cape St Francis.

The NBA also reports that multibeam data from research mapping and petroleum companies supplemented the national de Wet bathymetry in the Chalumna/Gxulu, Kei and East Coast canyons. The report notes that some industry datasets were supplied to researchers for the assessment; this does not establish permission for FishIQ reuse.

Primary inventory:
https://www.capenature.co.za/uploads/files/Resources/NBA2018_Vol4_Marine-Technical-Report.pdf (Chapter 3, Tables 5 and 6, approximately report pages 58–60)

The NBA explicitly states that national bathymetric coverage is better on the West and South coasts and that there is less research-vessel data north of East London. It calls for government, Navy, research and industry datasets to be consolidated into an improved public bathymetric dataset.

## 49.6 Coastal Viewer access rules and custodian route

DFFE's Coastal Viewer explains that its hosted data cannot be downloaded directly. Users must contact the relevant data custodian; where DFFE itself is custodian, datasets may be available through EGIS. DFFE also states that certain Marine Spatial Planning WMS services are view-only because of data agreements and may not represent the latest source release.

Sources:
- Coastal Viewer: https://ocims.environment.gov.za/coastalviewer/
- DFFE Data & Resources: https://ocims.environment.gov.za/DataResources
- DFFE EGIS: https://www.dffe.gov.za/egis
- Marine Spatial Planning access FAQ: https://ocims.environment.gov.za/MSP_process

The DFFE NDIR Bathymetry polyline layer remains a reference/contour service. Its feature-level source references and licence fields have not yet been retrieved. The Coastal Viewer guidance reinforces that the underlying data must be requested from its named custodian rather than scraped or assumed to be downloadable from the visual service.

## 49.7 Current status and next requests

Verified:
- A 2024 Port Elizabeth NORBIT multibeam survey exists, with a published 0.5 m cell-size statistic and listed XYZ deliverables.
- The East London 13-TIFF multibeam inventory, Gxulu ACEP Imida products, Summerstrand CGS side-scan layer and 2016 Kingklip Ridge singlebeam lead are listed in the NBA.
- Coastal Viewer data-access rules require custodian requests for non-DFFE data.

Still outstanding:
- Obtain the TNPA/Seashadow XYZ and grid and written commercial-use terms.
- Obtain Andrew Green's East London TIFFs and identify their source survey footprints, dates, resolution, datum and permissions.
- Obtain ACEP Imida Gxulu bathymetry and project-specific reuse conditions.
- Locate the 2016 Deep Secrets Kingklip Ridge singlebeam observations and cruise metadata.
- Obtain the CGS Summerstrand side-scan layer and confirm its actual deliverables and licence.
- Complete the DFFE Bathymetry layer's Eastern Cape feature query and source-reference inspection.

**Evidence status:** the 2024 report's equipment, reference system, survey date, line length, 0.50 m cell statistic and listed deliverable types were inspected in the published tender document. The underlying XYZ/grid files have not been obtained. The NBA inventory is verified as a report-level catalogue of unpublished source products; none of those Eastern Cape files has yet been acquired or licensed for FishIQ.

---

# 50. KINGKLIP RIDGE SOURCE TRACE AND TNPA DATA-CUSTODY ROUTE – 3 DECEMBER 2026

## 50.1 Kingklip Ridge is a real, mapped Eastern Cape feature with a defined scale

The NBA 2018 technical report gives a more precise description of the Kingklip Ridge off Cape St Francis, between Port Elizabeth and Cape St Francis. It reports a narrow ridge approximately 40 km long and 500 m wide, rising from depths greater than 700 m to as shallow as 350 m. The feature was mapped using singlebeam echosounder data from research vessel Algoa during the ACEP Deep Secrets cruise in 2016.

The report also says the ridge is associated with a kingklip spawning aggregation area and strong currents occur on its outer side. The singlebeam source is described as unpublished ACEP Deep Secrets data. This is a valuable Eastern Cape fishing-habitat demonstration target, but the published description is not a substitute for the underlying sounding transects or their licence.

Sources:
- NBA 2018, Volume 4, Chapter 3, bathymetry discussion and Table 5: https://opus.sanbi.org/sanbiserver/api/core/bitstreams/d46ae1a0-6625-4381-a70e-079099bb2c20/content
- Kingklip Ridge EBSA description: https://cmr.mandela.ac.za/cmr/media/Store/documents/EBSA/Descriptions/Secret%20Reef/Kingklip-Corals_Revised-Description-FINAL.pdf

## 50.2 Deep Secrets cruise catalogue record is not yet proof of the soundings

A MIMS catalogue record exists for “Deep Secrets: The Outer Shelf and Slope Ecosystems of the Eastern Cape on the Algoa Voyage 230”. It lists a cruise/project record and a geographic extent spanning part of the Eastern Cape and South Coast. Its displayed temporal extent is 26 September–25 October 2017, which does not align cleanly with the NBA's description of the Kingklip Ridge soundings as ACEP Deep Secrets cruise 2016.

The MIMS record is therefore a useful archive/custodian lead, but it has not been shown to contain the Kingklip Ridge singlebeam soundings themselves. Request the 2016 Algoa cruise identifier, raw or processed singlebeam depth/navigation records, and the specific data package used to map the ridge. Do not conflate the later MIMS cruise catalogue entry with the 2016 soundings.

MIMS record:
https://data.ocean.gov.za/mims/catalog/10.15493/dea.mims.26052239

## 50.3 A direct academic data-custodian route is available

The NBA report identifies Andrew Green (University of KwaZulu-Natal) as the source for the unpublished East London multibeam TIFFs and the ACEP Imida Amathole multibeam products. It also lists him as a contributor to the assessment. His published academic correspondence address is:

- Andrew Green, University of KwaZulu-Natal: greena1@ukzn.ac.za

This is a relevant route to request the 13 East London TIFFs, their source survey footprints and specifications, and the ACEP Imida Gxulu/Amathole bathymetry and associated data agreements. The request should distinguish the unpublished TIFF overlays from the original raw soundings and processed grids, and ask whether they are the same or overlapping products described in the 2017 East London shelf thesis.

Evidence for contact and role:
- NBA report author/source attribution: https://opus.sanbi.org/sanbiserver/api/core/bitstreams/d46ae1a0-6625-4381-a70b-079099bb2c20/content
- Published correspondence address: https://scielo.org.za/scielo.php?pid=S0038-23532022000800018&script=sci_arttext

## 50.4 TNPA is the primary route for the Port Elizabeth 2024 survey deliverables

The tender document confirms that the 2024 tanker berth bathymetric survey appears as Annexure A. The same procurement document states that TNPA, as Employer, would provide the Bathymetric Survey and Diving Report to the appointed contractor where available. The public survey report itself says supporting XYZ datasets, CAD drawings and KMZ files exist.

The tender was awarded to Stefanutti Stocks on 30 August 2024. This makes TNPA the most direct first contact for the deliverable package and any data-sharing permission; Seashadow Survey Solutions is the survey producer and a useful parallel technical contact. The report's inclusion in a public tender pack does not itself license the XYZ or processed grid for commercial redistribution.

TNPA public contact route:
- Customer care: customercare.tnpa@transnet.net
- Telephone: +27 860 109 330
- Current TNPA contact page: https://www.transnet.net/TNPA

Tender source:
https://publishedetenders.blob.core.windows.net/publishedetenderscontainer/72102/Section%202%20TNPA_2024_07_0002_72102_Scope%20of%20Works%20Reinstating%20Operations%20Tanker%20Berth.pdf

Award notice:
https://www.tenders-sa.org/sa-tenders/awarded/tnpa-2024-07-0002-72102-rfp-for-the-design-and-build-services-to-reinstate-operations-at-the-tanker--cmlnt1x0b0jlwla04ke5tdcpt

## 50.5 Refined request package and evidence status

The next data requests should be specific and small enough to be actionable:

**TNPA / Seashadow – Port Elizabeth tanker berth**
- Ask for a clipped XYZ sample and the 0.5 m processed grid, if releasable.
- Request survey boundary, coordinate and vertical reference, depth sign, sound-velocity/tide corrections, uncertainty/quality information and processing report.
- Ask who owns the deliverables and whether FishIQ may use a sample for commercial evaluation, display derived analysis, and redistribute neither raw nor processed source data.

**Andrew Green / UKZN – East London and ACEP Imida**
- Ask for the 13 TIFF overlays, a footprint index and the underlying source survey identifiers.
- Ask for the ACEP Imida Gxulu/Amathole bathymetry, backscatter and any soundings or video-linked ground-truth products.
- Request resolution, CRS, vertical datum, processing lineage, project-specific data agreements and commercial-use options.

**ACEP Deep Secrets / Kingklip Ridge**
- Ask for the 2016 Algoa cruise's exact survey dates, tracklines, singlebeam observations, navigation and vertical-reference metadata.
- Request the source package used to produce the 40 km by approximately 500 m ridge interpretation and applicable rights.

**Evidence status:** the ridge dimensions, source-vessel type, project attribution and relevant research contact are verified from published sources. The MIMS record is only a related cruise catalogue lead and is not proven to contain the 2016 ridge soundings. TNPA's tender establishes that the survey report and supporting deliverable types exist, but the actual XYZ/grid package and reuse permission remain outstanding. No new source files have been obtained or integrated.

---

# 51. ACEP DEEP SECRETS ECHO-SOUNDER DATASET – CATALOGUE RECORD IDENTIFIED – 3 DECEMBER 2026

## 51.1 Specific raw echo-sounder record located

MIMS contains a distinct record titled **“Echo sounder data from ACEP Deep Secrets: The Outer Shelf and Slope Ecosystems of the Eastern Cape on the Algoa Voyage 230, September 2016.”**

Catalogue record:
https://odp.saeon.ac.za/mims/catalog/ff3a6183-1f1e-472d-b8f7-2e4677164e07

The record confirms:
- Project: African Coelacanth Ecosystem Programme (ACEP).
- Publisher: Department of Forestry, Fisheries and the Environment (2022).
- Authors/data contributors include Kerry Sink, Prideel Majiedt, Ryan Palmer, Zoleka Filander, Lara Atkinson and Grant van der Heever.
- Methods: raw data in original instrument format, unprocessed.
- Instrument category: ECHO SOUNDERS.
- Catalogue temporal extent: 26 September 2017 to 25 October 2017.
- Broad geographic bounding rectangle: 19.334117°E–29.151667°E, 32.200897°S–36.760333°S.
- Catalogue access status: Embargoed.
- Contact person: Dr Kerry Sink, SANBI Marine Programme Manager, k.sink@sanbi.org.za.
- The record page displays no DOI for this specific echo-sounder item.

The record's cruise/project title says “September 2016”, while its temporal extent says 26 September–25 October 2017. This is an internal catalogue metadata discrepancy. The actual cruise date and relationship to the 2016 Kingklip Ridge soundings must be clarified with the data custodian.

## 51.2 Important distinction from the Kingklip Ridge source

The NBA 2018 report separately attributes the Kingklip Ridge singlebeam mapping to unpublished DEFF/ACEP Deep Secrets data collected aboard RV Algoa in 2016. The MIMS echo-sounder item is a plausible related archive record, but its catalogue temporal extent is in 2017 and its broad geographic rectangle does not identify individual soundings or tracklines.

Therefore, do not yet claim that this MIMS item is the exact Kingklip Ridge dataset. The request to SANBI should explicitly ask:
1. Whether this embargoed echo-sounder record contains the singlebeam observations used to map Kingklip Ridge.
2. Whether there are separate 2016 Algoa Deep Secrets soundings, tracklines or processed products for the ridge.
3. Whether the catalogue's 2017 temporal extent is correct, or a metadata error.
4. The instrument make/model, raw file format, navigation source, survey-line dates, depth units/sign, vertical datum, tide/sound-speed corrections and quality-control history.
5. Whether the data are still embargoed, who controls release, and whether a commercial evaluation licence can be granted to FishIQ.

## 51.3 Related Deep Secrets archive records

The same cruise/project collection has separate MIMS records for:
- Raw shipboard ADCP data: https://odp.saeon.ac.za/mims/catalog/ada505e4-c2d5-4627-ad70-ef01df0c2b3c
- Raw CTD data: https://odp.saeon.ac.za/mims/catalog/9bcf2453-3d6c-4b04-b624-aacc9c53a576
- Raw thermosalinograph data: https://odp.saeon.ac.za/mims/catalog/e4e37974-2fff-4115-b72d-e42584282c9c
- Raw SAWS weather data: https://data.ocean.gov.za/mims/catalog/21ec4974-10b1-4087-bf32-b97c3a774b19

These records corroborate that the cruise collection has multiple instrument-specific datasets and a shared custodian group. They are oceanographic context, not substitutes for the echo-sounder bathymetry.

The MIMS usage notice requires acknowledgement and citation of originators and publishers and compliance with the applicable data licence. The echo-sounder record links to a restricted licence/ethics/privacy document in the SAEON repository; its actual terms must be obtained and reviewed before access or reuse. The catalogue's Embargoed status is an access restriction, not a commercial-use licence.

## 51.4 Request priority and evidence status

This is now the highest-priority route for the Kingklip Ridge singlebeam source because it identifies a specific raw echo-sounder archive item and a named custodian. The enquiry should go to Dr Kerry Sink, with a copy/request for routing to the relevant ACEP/MIMS data managers if appropriate.

**Verified:** the distinct echo-sounder catalogue record, raw/unprocessed status, embargo flag, contact details, broad geographic extent and the 2017 temporal extent. The record page itself shows no DOI. The relationship between this record and the 2016 Kingklip Ridge soundings, the actual data files, detailed trackline coverage, instrument specification and commercial access remain unverified. No echo-sounder files have been downloaded or integrated into FishIQ.

---

# 52. HISTORICAL RESEARCH SURVEY DATABASE – PUBLIC GBIF DATASET IDENTIFIED – 3 DECEMBER 2026

## 52.1 Public dataset and persistent identifier

The SAEON Historical Research Survey Database (1897–1949), described in the NBA 2018 Marine Technical Report as a source for historical seabed observations, has a public biodiversity-data publication:

- Dataset: **FBIP: SAEON: Historical Research Survey Database (1897–1949)**
- DOI: https://doi.org/10.15468/sfwehq
- Dataset citation: Atkinson, L. & Ranwashe, F. (2017), Version 1.2, South African National Biodiversity Institute.
- A SeaKeys/FBIP data page lists downloadable FBIP (Excel) and GBIF (text) versions.
- The dataset is published as an occurrence dataset through the SANBI/GBIF publishing route.

Useful routes:
- FBIP SeaKeys data page: https://fbip.co.za/seakeys-project/
- FBIP data sets and release information: https://fbip.co.za/data-sets-2/
- GBIF DOI: https://doi.org/10.15468/sfwehq

## 52.2 What this dataset is – and is not

The NBA 2018 report describes 3,464 historical seabed records from 1897–1949, including grab, dredge and sounding-lead samples. Of these, 3,289 are within South Africa. The source archive contains records of government-led marine surveys from three research vessels. The report says SANBI further classified these records into a GIS layer for NBA ecosystem mapping.

However, the public FBIP/GBIF publication is an **occurrence dataset**, not a bathymetric raster or a modern sounding survey. It should be treated as historical station/sample and biological/seabed context unless inspection of the actual archive proves that usable position/depth fields are present. The NBA report cautions that station seabed observations were often associated with multiple gears and it was not always clear which gear underpinned an observation; sediment descriptions were not consistently based on analysed samples and are less reliable than processed sediment or multibeam data.

This dataset is therefore not a replacement for GEBCO, NOAA multibeam, de Wet DTM or the TNPA grid. Its value to FishIQ is potential historical context: former fishing grounds, sampled locations, gear/station history, and recorded seabed or biological observations that may help habitat interpretation and model validation after field-level inspection.

## 52.3 Reuse and data-quality handling

The FBIP data-sets page states that data generated through funded FBIP projects are made publicly available and reusable with attribution to the data provider; it also says that where projects incorporate third-party data, data-owner consent is required. The exact GBIF record's licence and metadata must still be checked directly before integration, and attribution should follow the dataset's recommended citation.

Do not assume that the occurrence points represent complete historical survey tracks, continuous seabed coverage or precise depth soundings. Preserve the original record fields, gear/source uncertainty and historical date. Any depth or seabed label used by FishIQ must be traceable to the source record and flagged as historical/observational rather than modern bathymetric truth.

## 52.4 Status

**Verified:** the historical database's existence, its 1897–1949 period, 3,464-record figure and South African record count as described in NBA 2018; the FBIP/GBIF occurrence publication and DOI; and the stated FBIP attribution/release policy.

**Outstanding:** downloading the archive; inspecting its schema and actual records; filtering Eastern Cape/Algoa Bay stations; confirming whether any soundings/depth values are present; and checking the exact GBIF licence and per-record source lineage. No historical records have yet been imported into FishIQ.

---

# 53. COUNCIL FOR GEOSCIENCE MARINE DATA CATALOGUE AND EASTERN CAPE ACCESS ROUTE – 3 DECEMBER 2026

## 53.1 Official CGS catalogue inspected

The Council for Geoscience (CGS) publishes a 246-page FY2022/23 Data Catalogue and Index:
https://www.geoscience.org.za/wp-content/uploads/2024/03/CGS-DATA-CATALOGUE-INDEX-FY2022_23.pdf

Its Marine Geoscience section (catalogue pages 233–234) explicitly lists bathymetric and marine-geoscience products, including:
- Maputaland (2005): vector bathymetry from various sources and a multibeam grid of canyon heads.
- Durban Bight (2005): singlebeam bathymetry grid, GeoTIFF/ASCII.
- Robben Island (2006): singlebeam bathymetry grid, GeoTIFF/ASCII.
- KZN Bathymetry (2009): contour data from CGS, Navy and GEBCO sources.
- Blood Reef (2010): singlebeam and multibeam grid, GeoTIFF/ASCII.
- Hout Bay (2012): multibeam grid, magnetic data and sediment thickness, GeoTIFF/ASCII.
- Mossel Bay (2014): multibeam grid, GeoTIFF/ASCII.
- Atlantic Seaboard (2018): multibeam grid, magnetic data and sediment thickness, GeoTIFF/ASCII.
- Table Bay (2019): multibeam grid, magnetic data and sediment thickness, GeoTIFF/ASCII.
- Lake Sibaya (2001–2002): singlebeam bathymetry grid, GeoTIFF/ASCII.

These catalogue entries establish that CGS has distributed bathymetry products in both vector and gridded formats, including high-resolution survey-derived products. However, the inspected Marine section does not list a named Eastern Cape/Algoa Bay bathymetry grid. This is not proof that CGS holds no such data: the catalogue is an FY2022/23 index and may not fully describe unpublished archives or newer SANMAP survey holdings.

## 53.2 Data request route and commercial implications

CGS identifies itself as the national custodian of geoscientific information and states that its catalogue includes data available at no cost and data available at a cost. The catalogue foreword directs data requests to the Public Information Officer:
- data@geoscience.org.za
- Interactive portal: https://maps.geoscience.org.za
- Gqeberha regional office: 16 2nd Avenue, Walmer, Gqeberha; +27 (0)41 581 1164/1156; info@geoscience.org.za.

CGS's PAIA manual also identifies data@geoscience.org.za as a route for data requests. The correct approach is to ask for an Eastern Cape/Algoa Bay marine survey inventory and obtain the current quote and written reuse conditions for each relevant item. Do not infer that data are free merely because they appear in a catalogue, or that a price quotation itself grants commercial reuse.

## 53.3 Specific request scope

Ask CGS to search its Marine Geoscience Unit archive and SANMAP programme records for:
1. Multibeam and singlebeam bathymetry around Algoa Bay, Cape Recife, Cape St Francis, East London, Amathole and the adjacent shelf/slope.
2. Survey footprints, tracklines and metadata, including surveys not published in the FY2022/23 catalogue.
3. Processed grids, XYZ soundings, raw sonar files, backscatter, side-scan and sub-bottom products.
4. Survey dates, vessel, sensor, positioning, sound-velocity/tide corrections, horizontal CRS, vertical datum, cell size, uncertainty and QA/QC.
5. Current availability, price, sample data and written licence options permitting commercial integration, derivative products and display in FishIQ.
6. Any CGS-held copies of the East London/ACEP Imida, Kingklip Ridge, or petroleum-company data referenced in the NBA 2018 marine report, including whether the CGS is the custodian or only a secondary archive.

## 53.4 Status

**Verified:** the official CGS catalogue and Marine Geoscience inventory; named bathymetry products and formats; distinction between no-cost and at-cost categories; CGS data-request email and Gqeberha office contact.

**Not established:** whether CGS currently holds unpublished Eastern Cape grids, whether any such data overlap the pilot bounds, their price, or FishIQ commercial reuse rights. No CGS bathymetry files have been downloaded or integrated.

---

# 54. GOVERNING ARCHITECTURE: DATA-SOURCE-INDEPENDENT INGESTION AND PROVIDER INTERCHANGEABILITY – 3 DECEMBER 2026

## 54.1 Core decision

FishIQ is a data-source-independent platform. The initial demonstration does **not** require two bathymetry datasets to be combined. It may use one suitable source, such as GEBCO 2026, to demonstrate the application and its analytical capabilities.

The purpose of the demonstration is to prove the platform and its workflow. A later data partnership should allow a new provider's permitted data to be introduced without rebuilding the application or making the prediction engine dependent on that provider.

## 54.2 Required architecture

All bathymetry providers connect through a standard ingestion and normalisation layer. The application and analysis engine consume FishIQ's canonical internal data model, not provider-specific file formats or APIs.

Conceptual flow:

1. **Provider adapters:** source-specific readers/importers for GeoTIFF, NetCDF, XYZ/CSV, BAG, vendor multibeam formats and future supported formats.
2. **Ingestion and validation:** inspect file integrity, schema, coordinate reference system, horizontal units, vertical datum/reference, depth sign, cell size or point spacing, coverage, no-data values, timestamps, processing lineage and quality indicators.
3. **Normalisation:** transform supported sources into a canonical spatial representation while preserving original source values and metadata. Never silently assume or convert an unknown vertical datum.
4. **Provenance and quality:** every imported observation/cell remains traceable to provider, dataset, survey, file, version, date, processing history, licence/permission, resolution and confidence/quality information.
5. **Storage and cataloguing:** register each source as an independently managed dataset with spatial footprint, supported variables, resolution, vertical reference, access conditions and processing status.
6. **Analysis services:** terrain, reef/habitat interpretation and prediction services query the canonical interface and can select, compare or combine sources according to explicit quality and coverage rules.
7. **Application presentation:** maps and user-facing features consume standard FishIQ services; they do not contain provider-specific assumptions.

## 54.3 Initial demonstration and later partner-data workflow

- **Demo stage:** configure one available and appropriately reusable source as the initial bathymetry provider. Demonstrate FishIQ's interface, provenance, terrain analysis and the wider fishing-intelligence workflow.
- **Partner stage:** obtain the partner's data and written permission/terms; select or implement the appropriate source adapter; ingest and validate a permitted sample; register it in the source catalogue.
- **Operational stage:** make the new dataset available to the same mapping and analytical services. The platform can then use it on its own, compare it with other sources, or fuse it with them where the data quality, datums, coverage and intended analysis justify doing so.
- **No forced fusion:** source combination is optional and must be an explicit analytical decision. A new dataset can be used independently; two datasets do not need to overlap or be combined merely to make the platform work.

## 54.4 Important engineering safeguards

- A new provider's data will not always be automatically plug-and-play. File formats, projections, vertical datums, units, depth sign, resolutions and quality standards differ. The adapter and validation layer handles these differences before data are exposed to the application.
- Unknown or conflicting vertical references must be flagged for resolution, not guessed.
- Preserve immutable source originals where permitted, plus checksums, metadata and import logs.
- Keep licensing and access permissions attached to each dataset and enforce them in display, export, processing and derivative-product workflows.
- Do not treat a provider's permission to inspect/evaluate a sample as permission for production use, public display or commercial redistribution.
- Support source priority and resolution-aware selection; do not automatically replace a trusted local high-resolution survey with a coarser global grid, or assume finer cell size alone guarantees better accuracy.
- The prediction engine must depend on canonical FishIQ services and quality-aware source selection, never on GEBCO, NOAA, CGS, TNPA, ACEP or any other single provider.

## 54.5 Acceptance test for future data-source integration

A provider source is considered integrated only when FishIQ can:
1. identify and ingest the permitted files;
2. validate format, spatial reference, units, vertical reference and depth convention;
3. register coverage, resolution, provenance, quality and licence conditions;
4. display the source in the application with correct attribution and appropriate quality indicators;
5. make its data available to the same terrain and habitat-analysis interfaces without provider-specific changes to the application or prediction engine; and
6. preserve the ability to disable, replace or update that source independently.

**This is a governing architectural requirement for all future FishIQ implementation decisions.**

---

# 55. MIMS ALGOA 241 – ADDITIONAL ENVIRONMENTAL DATA SOURCE, NOT BATHYMETRY – 3 DECEMBER 2026

## 55.1 Cruise and geographic relevance

The MIMS catalogue contains a substantial set of instrument datasets from the **Transkei Shelf Oceanography Cruise, RV Algoa Voyage 241**, July–August 2017:
- Parent cruise record DOI: https://doi.org/10.15493/dea.mims.26052244
- Cruise period: 12 July–14 August 2017 (some parent abstract wording gives 11 August; catalogue temporal extent gives 14 August).
- Broad geographic extent: 16.81°E–32.69°E, 28.24°S–39.53°S.
- Survey area: Transkei shelf and continental slope, approximately 20–1,000m, between Cape St Francis and Port Shepstone.
- Cruise objectives include oceanographic conditions, benthic habitats and biodiversity, and shelf connectivity.

## 55.2 Specific datasets identified

The parent catalogue links multiple instrument records, including:
- Raw and processed underway Thermosalinograph (TSG) observations, 6-second sampling, near-surface water intake at approximately 5m; TSG record DOI 10.15493/DEA.MIMS.09872023 (raw) and 10.15493/DEA.MIMS.09862023 (processed).
- Raw CTD dataset: https://odp.saeon.ac.za/mims/catalog/5b6cad67-117e-41fa-8251-c4d0bdd98ab7
- Processed CTD continuous dataset: https://data.ocean.gov.za/mims/catalog/e0b7779d-0dd4-494a-ad14-9d3f2dcb31a7
- Processed CTD discrete dataset: https://data.ocean.gov.za/mims/catalog/8109695a-fe61-4dfb-9d64-49d2356073e8
- Raw SPAR dataset: https://odp.saeon.ac.za/mims/catalog/b4e7fe33-de74-41e5-b5aa-b549cfbcd742

The processed CTD records describe water-column profiles including temperature, conductivity/salinity, pressure, oxygen and fluorescence. The processed continuous dataset covers 14 July–10 August 2017 and lists vertical observations from approximately 1m to 1,417m. The discrete CTD dataset reports UNESCO (1993) quality-control procedures and a geographic extent 24–31°E, 30.5–35°S, which overlaps the Eastern Cape pilot region. The processed TSG dataset describes inspection of ship trajectory and measurements and removal of unreliable observations.

## 55.3 Important distinction: CTD pressure/depth is not seabed bathymetry

These CTD vertical profiles are measurements of the water column at instrument stations. Their pressure/depth values do **not** represent seabed depth at every position and must not be ingested as bathymetric soundings. TSG depth is the intake depth (about 5m), not seafloor depth. The Algoa 241 records inspected do not identify a multibeam or singlebeam bathymetry product.

Searches of the parent cruise's linked digital objects and MIMS catalogue did not reveal a bathymetry/echo-sounder item for Algoa 241. This is a catalogue finding, not proof that no navigation soundings or unregistered shipboard echo-sounder records exist.

## 55.4 FishIQ relevance and reuse

These records are potentially valuable as independent environmental-data providers within the source-independent FishIQ architecture:
- CTD profiles may contribute water-column temperature, salinity, oxygen and fluorescence context.
- TSG may contribute underway near-surface temperature and salinity observations.
- SPAR may contribute surface photosynthetically active radiation context.
- Cruise navigation/time metadata can support spatial and temporal matching, subject to availability and licence conditions.

The processed CTD records inspected show CC BY-SA 4.0 and require attribution/citation. One catalogue record warns that older processed data may not align with current standards and may be reprocessed/replaced; use version identifiers and preserve quality notes. Verify the exact licence on every individual dataset before use. ShareAlike obligations need to be assessed for the particular form of integration and distribution.

## 55.5 Contact and outstanding work

The parent cruise contact is Tarron Lamont, DFFE, tlamont@dffe.gov.za. The raw/processed TSG contact is Leon Jacobs, LJacobs@dffe.gov.za. The CTD catalogue entries list Tarron Lamont and Gavin Tutt (GTutt@dffe.gov.za).

Outstanding: inspect actual downloaded record schemas and station/navigation fields; establish whether any additional echo-sounder/bathymetry files exist outside the public MIMS catalogue; verify per-record licences and version status; and assess whether the environmental observations can be integrated through the same provider-neutral ingestion interface.

**Status:** environmental dataset leads identified and geographically relevant; no files downloaded or integrated; no bathymetry product identified for this cruise.


---

# 56. DEMONSTRATION-FIRST DELIVERY PLAN AND PROVIDER-NEUTRAL ARCHITECTURE – 3 DECEMBER 2026

## 56.1 Clarification of the two-source demonstration concept

The demonstration does **not** require two data sources to be combined, nor does it require two sources to be available before development can begin. The intended approach is:

1. Build and demonstrate one functioning FishIQ platform using an available, suitable demonstration dataset.
2. Keep the platform independent of that initial provider.
3. When a new data partner supplies a dataset and the applicable access/reuse conditions are satisfied, register and ingest that provider through the same standard interface.
4. FishIQ should then make the new data available to the relevant mapping, seabed-analysis, habitat and prediction functions without requiring a redesign of the application or prediction engine.

The demonstration source is therefore a replaceable starting point, not a permanent dependency. Additional providers may be connected later, individually, as they become useful and authorised.

## 56.2 Governing architecture

FishIQ must use a provider-neutral data architecture:

- **Application and domain logic:** maps, seabed visualisation, habitat analysis and fishing-intelligence/prediction functions consume standard FishIQ data products, not provider-specific formats or APIs.
- **Provider adapters:** each source has a separate connector/adapter responsible for retrieving or receiving its data and translating it into the common ingestion contract.
- **Ingestion and validation:** validate file structure, coordinates, units, horizontal CRS, vertical datum/reference, depth sign convention, timestamps, resolution, coverage, provenance, quality flags and licence/access metadata before publication.
- **Canonical internal representation:** retain original source files and metadata where permitted, and create normalised, traceable internal representations for downstream processing. Never silently discard source values or alter depth sign/datum without recording the transformation.
- **Source registry:** each provider/dataset has an independent configuration and status, including source identity, version, coverage, format, update method, licence/permissions, attribution and validation outcome.
- **Processing and prediction:** downstream processing operates on canonical data and explicit quality/provenance information. It must not assume GEBCO, NOAA or any future partner is always present.
- **Graceful availability:** a missing, delayed or withdrawn provider must not break unrelated application functions. Existing valid data can remain available subject to its terms and freshness policy.

A new provider will not necessarily be literally plug-and-play: different formats, datums, units, sampling patterns and quality standards require adapter configuration and validation. The design objective is that, once a compatible adapter and dataset configuration are established, adding that provider does not require rebuilding the core application.

## 56.3 Demonstration implementation priority

The project now moves from broad source discovery to implementation:

1. Establish the smallest working FishIQ demonstration using the available suitable baseline data. GEBCO 2026 is the current candidate for broad regional bathymetry, subject to obtaining and validating its regional elevation and matching TID subsets.
2. Implement the provider-neutral ingestion contract and source registry before coupling application features to any particular provider.
3. Treat NOAA MV1112 as an optional additional integration/test dataset, not a prerequisite for the demo. Its raw files have been supplied in the conversation, but they have not yet been decompressed, parsed, processed or validated; no derived bathymetry grid is claimed.
4. Build the initial map/seabed display and source-quality/provenance presentation around the canonical internal representation.
5. Add initial terrain/habitat analysis and prediction capabilities incrementally, keeping their inputs provider-independent.
6. Retain the already researched sources (including TNPA, GeMaP/ACEP, East London multibeam, de Wet and other archives) in the source inventory for later partner integrations. Do not continue expanding the source hunt as a blocker to the demonstration.

## 56.4 Partner demonstration proposition

The demonstration should show a working platform and explain what additional permitted partner data could improve. It should not imply that FishIQ already holds, owns or has permission to redistribute a partner's restricted survey data.

A future partner workflow is: receive a sample and its terms; configure the relevant provider adapter; validate its metadata and technical characteristics; ingest it into the canonical representation; compare its coverage/resolution/quality with existing data; and show the resulting improvement in FishIQ. The partner's data remains separately attributed and governed by its applicable terms.

## 56.5 Current implementation truth and acceptance criteria

The following distinctions must remain explicit in project reporting:

- GEBCO 2026 has been identified as the proposed broad baseline, but its Eastern Cape elevation and TID subsets have **not** yet been downloaded or analysed.
- NOAA MV1112 is a confirmed local raw multibeam source and two raw files have been uploaded by the user, but they have **not** yet been processed or validated and are not a working FishIQ grid.
- No FishIQ bathymetry ingestion pipeline, source registry, canonical bathymetry store, production map layer or prediction engine is claimed complete by this planning decision.
- The data-source research inventory is useful background, not the critical path for the first demonstration.

The first implementation milestone is complete only when FishIQ can ingest at least one permitted bathymetry dataset through the standard interface, validate and retain its provenance/quality metadata, and display the resulting data in the application without provider-specific assumptions in the application layer. A later provider test should demonstrate that a second adapter can be added without redesigning the core.

**Governing decision:** build the FishIQ platform once; add data providers independently as needed. The demo dataset is a starting input, not the architecture.


---

# 57. FIRST APPLICATION FOUNDATION COMMITTED – 3 DECEMBER 2026

The repository now contains the first application code alongside this master blueprint. This is an initial browser-based application foundation, not yet a deployed or data-connected FishIQ product.

## 57.1 Initial files

- `index.html`: application entry point and initial FishIQ dashboard shell.
- `styles.css`: responsive dark marine visual system.
- `manifest.webmanifest`: initial PWA manifest.
- `src/main.js`: browser entry point; renders the provider registry.
- `src/data/provider-contract.js`: provider-neutral dataset descriptor requirements and basic validation for required metadata, geographic bounds and depth convention.
- `src/data/provider-registry.js`: independent provider registry with initial GEBCO and NOAA MV1112 entries.

## 57.2 What this foundation establishes

- The application can display multiple independently registered data providers.
- Provider identity and status are separate from the application UI.
- Dataset descriptors are expected to carry coverage, horizontal CRS, vertical reference, units, depth convention, provenance and licence information.
- Basic validation rejects incomplete descriptors and invalid geographic bounds.
- GEBCO is recorded as the initial demonstration candidate, pending regional data download and validation.
- NOAA MV1112 is recorded as an optional test provider; its raw files remain unprocessed and are not represented as an available bathymetry grid.

## 57.3 Explicit limitations

This first commit is a code foundation only. It does not yet include a build system, automated tests, map engine, backend, file upload/ingestion pipeline, GeoTIFF/NetCDF reader, raster store, service worker/offline caching, actual GEBCO data, processed NOAA data, seabed analysis or prediction logic. The manifest has no installed icon assets yet. No deployment or runtime test is claimed.

## 57.4 Next implementation steps

1. Add a lightweight build/test setup and verify the initial app locally/through CI.
2. Expand the dataset contract to represent raster grids and point soundings, including resolution, nodata, units, datum transformations and source-quality metadata.
3. Implement a controlled ingestion path for the GEBCO elevation and matching TID files.
4. Add map rendering only after the first validated regional data product and its display requirements are established.
5. Keep provider-specific parsing inside adapters; application and prediction code must consume canonical FishIQ data products.

**Status:** initial application shell, provider registry and descriptor validation committed to the repository; no data ingestion or deployment completed.


---

# 58. PROVIDER ADAPTER AND VALIDATION FOUNDATION – 3 DECEMBER 2026

The next implementation increment establishes the first reusable ingestion boundary and automated checks.

## 58.1 Added components

- `src/data/provider-adapter.js`: adapter factory requiring a provider identity, metadata description function and source-specific reader. It validates metadata before reading and returns a standard ingestion result.
- Canonical sounding record helper: preserves longitude, latitude, original depth value, timestamp, quality information and a source reference. It does not silently flip depth signs or alter vertical datums.
- Expanded `src/data/provider-contract.js`: validates dataset kind, geographic bounds, depth convention and raster resolution/no-data declaration in addition to required provenance and reference metadata.
- `package.json`: adds Node.js syntax-check and built-in test commands without adding runtime dependencies.
- `tests/provider-contract.test.js`: tests valid/invalid descriptors, canonical sounding provenance, adapter validation and provider identity.
- `.github/workflows/checks.yml`: runs syntax checks and automated tests on pushes and pull requests to main.

## 58.2 Data-model rules

- Raster grids and point soundings are represented as distinct dataset kinds; they must not be conflated.
- A depth value remains in its source unit and sign convention until a deliberate conversion is applied and recorded.
- Every canonical sounding retains a source reference so FishIQ can trace it back to its original provider/file/record.
- A dataset is not publishable merely because it is registered. Metadata validation and actual data-quality checks remain separate steps.
- Unknown vertical references and licence conditions must be stated as unknown/restricted/pending rather than guessed.

## 58.3 Current state and limitations

The adapter boundary and tests have been committed, but the tests have not yet been executed in a live CI run in this work session. No actual NetCDF, GeoTIFF or NOAA vendor-file parser exists yet. No GEBCO subset has been downloaded, no NOAA sounding has been parsed, and no canonical bathymetry product has been generated. The application remains an early static browser shell; it has not been deployed.

## 58.4 Next steps

1. Verify the CI workflow result and correct any test or syntax failures.
2. Add a safe raster ingestion adapter for the actual GEBCO subset format selected (prefer GeoTIFF for an initial browser/GIS workflow, or NetCDF if that simplifies faithful metadata retention).
3. Preserve the matching GEBCO Type Identifier grid as a companion quality/provenance layer, not as elevation.
4. Define raster tile/chunk handling so regional data can be displayed efficiently without loading an entire global grid.
5. Only then connect a map renderer and expose validated layers in the application.

**Milestone:** a provider adapter boundary and test suite now exist; real dataset ingestion and display remain outstanding.


---

# 59. COMPANION ELEVATION / TID GRID VALIDATION – 3 DECEMBER 2026

The first source-specific compatibility rule is now implemented for GEBCO-style elevation and Type Identifier (TID) companions.

## 59.1 Added grid-pairing logic

- `src/data/grid-pairing.js` validates that two companion grids have matching horizontal CRS, exact geographic coverage, cell resolution and raster dimensions.
- A mismatch is rejected rather than silently overlaying grids that may be spatially misaligned.
- The module includes the recognised GEBCO TID code descriptions, keeping source classification separate from elevation/depth values.
- Unknown TID codes are labelled unrecognised rather than guessed.

## 59.2 Important interpretation rule

The TID grid is not a depth grid and is not, by itself, a complete accuracy or uncertainty estimate. It identifies the type of source used for the bathymetric cell. FishIQ must display it as a provenance/source-classification layer and must not convert its integer codes into depths.

The elevation grid's vertical reference remains a separate property. Pairing requires matching horizontal geometry, not an assumption that the TID layer has a vertical datum.

## 59.3 Current state

Metadata-level companion-grid validation and unit tests have been added. The raster files themselves have not yet been downloaded or pixel-inspected, so this does not establish that a real GEBCO subset is ready or aligned. The next CI run must confirm the expanded test suite passes.

**Milestone:** FishIQ can now test whether two declared companion grids are geometrically compatible before treating them as a pair.


---

# 60. BROWSER GEOTIFF INGESTION WORKFLOW – 9 DECEMBER 2026

The application now has its first real raster-file inspection workflow. This is an important step beyond the earlier metadata-only adapter foundation.

## 60.1 Browser GeoTIFF reader

- Added `geotiff.js` (MIT-licensed, version range `^3.0.5`) for browser-side GeoTIFF parsing. The library supports Blob/ArrayBuffer inputs, geospatial metadata inspection and raster window reads. See the [geotiff.js documentation](https://geotiffjs.github.io/geotiff.js/).
- Added `src/data/geotiff-reader.js` to inspect a selected GeoTIFF, extract image dimensions, bounding box, CRS, cell resolution and GDAL no-data value, and read a bounded preview capped at 1,024 cells along the longest dimension.
- The first preview path intentionally accepts EPSG:4326 only. Other CRSs are rejected rather than incorrectly interpreting projected coordinates as longitude/latitude.
- The reader distinguishes elevation from TID by role. Elevation is treated as positive-up source values; TID is non-depth source classification. Original numeric values are not converted.
- Extracted metadata is checked against the common FishIQ dataset contract before acceptance.

## 60.2 Paired-grid workflow in the application

- Added `src/data/bathymetry-pair.js` to inspect elevation and TID files together.
- Added two file selectors and an inspection action to the dashboard.
- Both previews are read locally in the browser; the selected files are not uploaded to a FishIQ server.
- The pair is rejected unless the two rasters have matching horizontal CRS, coverage, cell resolution and dimensions, and the expected elevation/TID roles.
- The result reports coverage, dimensions, preview value range, CRS and resolution.
- Vertical reference, units and licence remain explicitly pending source metadata review. The GeoTIFF alone is not assumed to establish those details.

## 60.3 Build and test setup

- Added Vite as the application build/development tool and `geotiff.js` as a runtime dependency.
- Added `.gitignore` entries for `node_modules` and `dist`.
- CI now installs dependencies, runs syntax checks, runs automated tests and builds the production application.

## 60.4 Scope and limitations

This is a browser-side **inspection and preview** workflow, not yet a full ingestion/storage or map-rendering pipeline. The preview is deliberately downsampled and must not be used for scientific analysis or fishing predictions. No actual GEBCO elevation/TID files have yet been loaded through the application. The current parser path is GeoTIFF; NetCDF support is not implemented. The first-pass CRS check is limited to EPSG:4326. A passed metadata pairing does not establish that the source's vertical datum, units, licence or underlying bathymetric quality are suitable.

GitHub Actions run #23 completed successfully for the documented repository state: dependency installation, syntax checks, all eight automated tests and the Vite production build passed.

**Milestone:** the application now contains a paired GeoTIFF selection and metadata/preview inspection workflow, ready for validation with the actual GEBCO regional files.

---

# 61. GEBCO TID SOURCE-CLASS SUMMARY – 9 DECEMBER 2026

The browser inspection workflow now interprets the sampled values in the GEBCO Type Identifier (TID) preview as source classes. This remains a provenance summary, not a depth or accuracy calculation.

## 61.1 Source-class summary

- Added `src/data/tid-summary.js` to count recognised and unrecognised integer TID codes in the bounded preview.
- Each class is reported with its GEBCO code description, sample count and percentage of valid TID samples.
- No-data cells and invalid/non-integer values are counted separately and excluded from class percentages.
- The dashboard displays the leading source classes and the no-data/invalid sample counts alongside the elevation and TID grid inspection results.

## 61.2 Interpretation safeguards

- TID codes remain source classifications and are never treated as depths.
- Percentages describe only the downsampled preview, not the full raster or the geographic area covered by each source type.
- A TID source class does not independently establish measurement accuracy, uncertainty, survey density or fitness for navigation.
- The preview remains unsuitable for scientific analysis or fishing predictions.

## 61.3 Verification and current status

GitHub Actions run #29 completed successfully. Dependency installation, JavaScript syntax checks, automated tests and the Vite production build all passed.

No actual GEBCO files have yet been loaded. Real-data validation, complete source metadata review, persistent raster storage and map rendering remain outstanding.

**Milestone:** FishIQ's paired GeoTIFF inspection now reports both raster geometry and a transparent summary of the sampled TID source classes, without overstating what those classes prove.

---

# 62. FIRST GEOGRAPHIC BATHYMETRY PREVIEW – 9 DECEMBER 2026

The paired GeoTIFF inspection workflow now renders a geographic raster preview directly in the browser after both companion grids pass metadata pairing.

## 62.1 Raster preview rendering

- The GeoTIFF reader retains the bounded, downsampled pixel arrays from the elevation and TID previews. It does not load the full regional raster into application memory.
- Added `src/data/raster-preview.js` to render the preview to a browser canvas.
- Bathymetry mode uses a depth/elevation colour ramp, with positive source elevations distinguished from negative underwater values. Original source values are not converted or assigned unverified units.
- Source-types mode displays GEBCO TID categories with a separate categorical palette. Unknown codes remain visibly distinct rather than being silently assigned a known class.
- The dashboard provides a mode switch and explanatory legend. The map preview remains explicitly labelled as downsampled and unsuitable for navigation or scientific analysis.

## 62.2 Scope and limitations

This is a first geographic raster preview, not yet a full interactive basemap, tiled map service, bathymetric contour renderer or production data store. It uses the geographic extent and raster grid supplied by the selected GeoTIFFs. The initial parser still requires EPSG:4326 and a matching single-band elevation/TID pair.

The preview is not evidence that actual GEBCO data has been validated: no real GEBCO regional files have yet been loaded. The full-resolution data pipeline, source metadata review, persistent storage, interactive geographic navigation and prediction layers remain future work.

## 62.3 Verification

GitHub Actions run #38 completed successfully. Dependency installation, JavaScript syntax checks, the automated test suite and the Vite production build passed.

**Milestone:** after selecting a compatible elevation/TID pair, FishIQ can now display a downsampled bathymetry preview and switch to a separate TID source-classification view.

---

# 63. BOUNDED NATIVE-RESOLUTION REGIONAL RASTER READ – 9 DECEMBER 2026

FishIQ now has a second data-access path alongside the small visual preview: it can read a selected geographic window from the original elevation and TID GeoTIFFs at their native pixel resolution.

## 63.1 Regional window reader

- Added `src/data/regional-window.js`.
- Geographic west/south/east/north bounds are converted to a pixel window using the raster's geographic extent and dimensions.
- The reader requests only that pixel window from each GeoTIFF; it does not resample the selected window.
- Elevation and TID reads are required to resolve to the same pixel window and dimensions.
- A hard limit of 1,000,000 cells per layer prevents accidental large in-memory reads. Oversized requests are rejected with guidance to choose a smaller area.
- The dashboard exposes editable geographic bounds and reports the native dimensions and number of original cells read.

## 63.2 Guardrails and limitations

The current regional reader requires single-band EPSG:4326 GeoTIFFs. The requested bounds must fall entirely inside each raster's coverage. It reads the selected window into browser memory and does not yet persist it, cache it, stream it in tiles, or draw it as a navigable full-resolution map. The one-million-cell limit is a safety ceiling, not a promise that every mobile device can comfortably process that many cells.

The existing metadata pairing step remains required before the regional read. No actual GEBCO files have yet been supplied or validated, so this milestone confirms the tested window calculations and application workflow—not the real-world correctness of a GEBCO download.

## 63.3 Verification

GitHub Actions run #46 passed dependency installation, syntax checks, all automated tests and the Vite production build. The regional-window tests cover geographic-to-pixel mapping, full-coverage reads, out-of-bounds rejection, invalid extents and the cell safety limit.

**Milestone:** FishIQ can now request a bounded native-resolution elevation/TID window without loading the complete regional rasters into memory.


---

# 64. GEOGRAPHIC PREVIEW COORDINATES AND SAMPLE INSPECTION – 9 DECEMBER 2026

The downsampled seabed preview now exposes its geographic extent and supports point inspection directly on the raster.

## 64.1 Geographic coordinate mapping

- Added `src/data/geographic-inspection.js` with tested conversions between normalized preview positions and geographic longitude/latitude.
- Raster rows are treated as north-to-south, matching the GeoTIFF preview orientation.
- Click/tap positions are clamped to the displayed raster and mapped to the nearest preview cell.
- The helper returns the selected cell's approximate geographic coordinate, elevation sample and TID code.

## 64.2 Dashboard interaction

- The preview displays its west/south/east/north geographic extent.
- Tapping or clicking the preview reports the approximate coordinate, elevation value in unverified source units and corresponding TID code.
- The readout is explicitly a downsampled preview sample. It is not a native-resolution measurement, navigation aid, scientific result or fishing prediction.
- The existing native-resolution regional window reader remains a separate operation.

## 64.3 Verification and limitations

Automated tests cover geographic corner mapping, interior coordinate conversion, invalid input handling, edge clamping and paired preview sampling. This is coordinate-aware preview inspection, not yet pan/zoom navigation, a tiled map, contour rendering or persistent regional data storage.

No actual GEBCO regional files have yet been loaded. The geographic extent and sample values shown in a real session will come from the user's selected GeoTIFF pair; source units, vertical reference and licence still require independent metadata review.

**Milestone:** FishIQ's raster preview now supports geographically referenced point inspection without confusing downsampled preview samples with native-resolution data.


---

# 65. RASTER PREVIEW ZOOM AND PAN – 9 DECEMBER 2026

The geographic seabed preview now supports basic navigation within the loaded downsampled raster.

## 65.1 Navigation controls

- Added tested normalized viewport utilities in `src/data/raster-viewport.js`.
- Zoom in/out buttons and reset-view control.
- Pointer dragging pans the visible raster; mouse-wheel zoom is anchored around the cursor.
- The visible geographic bounds update as the viewport changes.
- Point inspection accounts for the current viewport, so tapped coordinates and sampled preview cells remain aligned after zooming and panning.
- The canvas interaction supports pointer events for mouse and touch input.

## 65.2 Limits

This is navigation of the in-memory downsampled preview only. It does not fetch higher-resolution tiles or increase source detail when zoomed. The native-resolution regional window reader remains separate. No map basemap, tile pyramid, contour overlay or offline cache is included. The preview remains unsuitable for navigation.

## 65.3 Verification

Automated tests cover viewport normalization, anchored zoom, minimum zoom extent, edge constraints and panning. GitHub Actions run #61 exposed a floating-point precision assertion in the panning test; the assertion has been corrected to use a numeric tolerance. The corrected commit is now on main and awaits its CI result.

**Milestone:** users can explore the geographic raster preview and inspect approximate samples while retaining accurate geographic bounds for the visible area.

---

# 66. BATHYMETRY CONTOUR OVERLAY – 9 DECEMBER 2026

The geographic raster preview now supports an optional contour overlay derived from the sampled elevation raster.

## 66.1 Contour extraction and display

- Added `src/data/contours.js` with a marching-squares contour extractor.
- Contour levels use a configurable interval, defaulting to 10 **source units**.
- The preview includes a show/hide control and an editable interval.
- Contours are drawn over the bathymetry view and remain aligned with the existing zoomed/panned viewport.
- Cells containing non-finite or declared no-data values are skipped.
- A maximum segment budget and a limit on contour-level count guard against excessive work on large or extreme-value previews.
- Automated tests cover contour extraction, no-data handling, flat rasters, invalid intervals and the segment cap.

## 66.2 Interpretation and limitations

These are preview isolines generated from the **downsampled elevation preview**, not native-resolution chart contours. They are not labelled as metres or fathoms because the selected GeoTIFF's vertical units and vertical reference have not yet been independently confirmed. The interval is therefore explicitly expressed in source units, and no datum or unit conversion is applied.

The overlay is a visual aid for inspecting raster shape only. It does not establish seabed depth accuracy, survey quality, navigational safety or fishing suitability. No real GEBCO regional data has yet been loaded through the app.

## 66.3 Verification

GitHub Actions run #73 passed dependency installation, JavaScript syntax checks, all 30 automated tests and the Vite production build.

**Milestone:** FishIQ now has an optional, configurable contour overlay for the downsampled bathymetry preview, with source-unit and data-quality safeguards retained.


---

# 67. BROWSER MODULE RESOLUTION AND SUBPATH DEPLOYMENT – 17 DECEMBER 2026

A browser runtime error was reported when opening FishIQ from a subdirectory: `Failed to resolve module specifier "geotiff"`. The application source imports GeoTIFF by its npm package name, which browsers cannot resolve when the unbundled source tree is served directly.

## 67.1 Resolution

- Added an HTML import map mapping the `geotiff` package to the version-pinned jsDelivr ESM distribution. This supports direct-source hosting where the browser sees the original module imports.
- The normal Vite production build continues to resolve and bundle the installed npm dependency locally; the import map is only a browser fallback for unbundled-source hosting.
- Added `vite.config.js` with `base: "./"` so generated production asset URLs remain relative when the app is hosted beneath a path such as `/F-IQ/`.
- Changed the HTML manifest, stylesheet, home link and source entry references to relative paths so they do not incorrectly resolve against the domain root on subdirectory installs.

## 67.2 Deployment guidance and limits

For production, deploy the contents of Vite's generated `dist/` directory. Do not treat the raw repository source tree as the production build: the Vite build bundles npm dependencies and emits browser-ready assets. The import map is a compatibility fallback for direct-source hosting and requires network access to jsDelivr when GeoTIFF inspection is used. The production bundle does not need that CDN fallback for GeoTIFF.

## 67.3 Verification

The source-level module mapping and relative paths are committed on `main`. A fresh CI run is required to confirm the new Vite configuration and production output; no live-host deployment or browser session has been verified by this change alone.

**Milestone:** the reported bare-module failure has a browser fallback, and Vite builds are configured for portable subdirectory hosting.
