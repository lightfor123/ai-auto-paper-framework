param(
    [string]$BrowserExe = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    [int]$DelayMilliseconds = 900
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $BrowserExe)) {
    throw "browser exe not found: $BrowserExe"
}

$journals = @(
    @{ Id = 1; Name = "Nature"; Url = "https://www.nature.com/nature/" },
    @{ Id = 2; Name = "Science"; Url = "https://www.science.org/journal/science" },
    @{ Id = 3; Name = "PNAS"; Url = "https://www.pnas.org/" },
    @{ Id = 4; Name = "Nature Communications"; Url = "https://www.nature.com/ncomms/" },
    @{ Id = 5; Name = "One Earth"; Url = "https://www.sciencedirect.com/journal/one-earth" },
    @{ Id = 6; Name = "Nature Cities"; Url = "https://www.nature.com/natcities/" },
    @{ Id = 7; Name = "npj Urban Sustainability"; Url = "https://www.nature.com/npjurbansustain/" },
    @{ Id = 8; Name = "Cities"; Url = "https://www.sciencedirect.com/journal/cities" },
    @{ Id = 9; Name = "Urban Climate"; Url = "https://www.sciencedirect.com/journal/urban-climate" },
    @{ Id = 10; Name = "Urban Studies"; Url = "https://journals.sagepub.com/home/usj" },
    @{ Id = 11; Name = "Environment and Urbanization"; Url = "https://journals.sagepub.com/home/eau" },
    @{ Id = 12; Name = "Sustainable Cities and Society"; Url = "https://www.sciencedirect.com/journal/sustainable-cities-and-society" },
    @{ Id = 13; Name = "Habitat International"; Url = "https://www.sciencedirect.com/journal/habitat-international" },
    @{ Id = 14; Name = "Nature Climate Change"; Url = "https://www.nature.com/nclimate/" },
    @{ Id = 15; Name = "Nature Sustainability"; Url = "https://www.nature.com/natsustain/" },
    @{ Id = 16; Name = "Global Environmental Change"; Url = "https://www.sciencedirect.com/journal/global-environmental-change" },
    @{ Id = 17; Name = "Environmental Research Letters"; Url = "https://iopscience.iop.org/journal/1748-9326" },
    @{ Id = 18; Name = "Earth's Future"; Url = "https://agupubs.onlinelibrary.wiley.com/journal/23284277" },
    @{ Id = 19; Name = "Communications Earth & Environment"; Url = "https://www.nature.com/commsenv/" },
    @{ Id = 20; Name = "Landscape and Urban Planning"; Url = "https://www.sciencedirect.com/journal/landscape-and-urban-planning" },
    @{ Id = 21; Name = "Remote Sensing of Environment"; Url = "https://www.sciencedirect.com/journal/remote-sensing-of-environment" },
    @{ Id = 22; Name = "Land Use Policy"; Url = "https://www.sciencedirect.com/journal/land-use-policy" },
    @{ Id = 23; Name = "Science of the Total Environment"; Url = "https://www.sciencedirect.com/journal/science-of-the-total-environment" },
    @{ Id = 24; Name = "Journal of Cleaner Production"; Url = "https://www.sciencedirect.com/journal/journal-of-cleaner-production" },
    @{ Id = 25; Name = "Building and Environment"; Url = "https://www.sciencedirect.com/journal/building-and-environment" },
    @{ Id = 26; Name = "Environmental Science & Technology"; Url = "https://pubs.acs.org/journal/esthag" },
    @{ Id = 27; Name = "International Journal of Environmental Research and Public Health"; Url = "https://www.mdpi.com/journal/ijerph" },
    @{ Id = 28; Name = "Resources Conservation and Recycling"; Url = "https://www.sciencedirect.com/journal/resources-conservation-and-recycling" },
    @{ Id = 29; Name = "Applied Energy"; Url = "https://www.sciencedirect.com/journal/applied-energy" },
    @{ Id = 30; Name = "Energy and Buildings"; Url = "https://www.sciencedirect.com/journal/energy-and-buildings" },
    @{ Id = 31; Name = "Ecological Indicators"; Url = "https://www.sciencedirect.com/journal/ecological-indicators" }
)

foreach ($journal in $journals) {
    Write-Output ("[{0}] {1} -> {2}" -f $journal.Id, $journal.Name, $journal.Url)
    Start-Process -FilePath $BrowserExe -ArgumentList @($journal.Url)
    Start-Sleep -Milliseconds $DelayMilliseconds
}
