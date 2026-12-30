# Compress a video with the encoder built into Windows.
# .\encode-video.ps1 -In trailer.mp4 -Out out.mp4 -W 1280 -H 720 -Kbps 3000 [-Start 0 -Seconds 12] [-Mute]
param($In,$Out,[int]$W,[int]$H,[int]$Kbps,[double]$Start=0,[double]$Seconds=0,[switch]$Mute)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null=[Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]
$null=[Windows.Storage.StorageFolder,Windows.Storage,ContentType=WindowsRuntime]
$null=[Windows.Media.Transcoding.MediaTranscoder,Windows.Media.Transcoding,ContentType=WindowsRuntime]
$null=[Windows.Media.MediaProperties.MediaEncodingProfile,Windows.Media.MediaProperties,ContentType=WindowsRuntime]
$m=[System.WindowsRuntimeSystemExtensions].GetMethods()
$op=($m|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'})[0]
$ap=($m|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress`1'})[0]
function Wait-Op($o,$t){$k=$op.MakeGenericMethod($t).Invoke($null,@($o));$k.Wait();$k.Result}
$src=Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($In)) ([Windows.Storage.StorageFile])
$dir=Wait-Op ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync((Split-Path $Out))) ([Windows.Storage.StorageFolder])
$dst=Wait-Op ($dir.CreateFileAsync((Split-Path $Out -Leaf),[Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
$p=[Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp4([Windows.Media.MediaProperties.VideoEncodingQuality]::HD720p)
$p.Video.Width=$W;$p.Video.Height=$H;$p.Video.Bitrate=$Kbps*1000;$p.Video.FrameRate.Numerator=30;$p.Video.FrameRate.Denominator=1
if($Mute){$p.Audio=$null}else{$p.Audio.Bitrate=128000}
$t=New-Object Windows.Media.Transcoding.MediaTranscoder
$t.VideoProcessingAlgorithm=[Windows.Media.Transcoding.MediaVideoProcessingAlgorithm]::MrfCrf444
if($Start){$t.TrimStartTime=[TimeSpan]::FromSeconds($Start)}
if($Seconds){$t.TrimStopTime=[TimeSpan]::FromSeconds($Start+$Seconds)}
$r=Wait-Op ($t.PrepareFileTranscodeAsync($src,$dst,$p)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
if(-not $r.CanTranscode){"FAILED: $($r.FailureReason)";exit 1}
$ap.MakeGenericMethod([double]).Invoke($null,@($r.TranscodeAsync())).Wait()
"{0}: {1:N1} MB" -f $Out,((Get-Item $Out).Length/1MB)
