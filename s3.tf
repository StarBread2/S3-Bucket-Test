resource "aws_s3_bucket" "site" {
    bucket = "jordanlovesu"
}
resource "aws_s3_bucket" "logs" {
    bucket = "jordanlovesu-logs"
}

resource "aws_s3_bucket_public_access_block" "site" {
    bucket = aws_s3_bucket.site.id

    block_public_acls = false
    ignore_public_acls = false
    block_public_policy = false
    restrict_public_buckets = false
}
resource "aws_s3_bucket_website_configuration" "site" {
    bucket = aws_s3_bucket.site.id

    index_document {
        suffix = "index.html"
    }

    error_document {
        key = "index.html"  
    }
}
resource "aws_s3_bucket_policy" "site" {
    bucket = aws_s3_bucket.site.id
    depends_on = [ aws_s3_bucket_public_access_block.site ]

    policy = jsonencode({
        Version =  "2012-10-17",
        Statement = [
            {
                Effect = "Allow",
                Principal = "*",
                Action = "s3:GetObject",
                Resource =  "${aws_s3_bucket.site.arn}/*"
            }
        ]
    })
}
resource "aws_s3_bucket_logging" "site" {
    bucket = aws_s3_bucket.site.id

    target_bucket = aws_s3_bucket.logs.id
    target_prefix = "logs/"
}

resource "aws_s3_object" "files" {
    bucket = aws_s3_bucket.site.id 

    for_each = fileset("src", "**")

    content_type = lookup(
        {
            html = "text/html"
            css  = "text/css"
            js   = "application/javascript"
            jpg  = "image/jpeg"
            png  = "image/png"
            mp3  = "audio/mpeg"
        },
        split(".", each.value)[length(split(".", each.value)) - 1],
        "application/octet-stream"
    )
    key = each.value
    source = "src/${each.value}"
}





output "website" {
    value = "${aws_s3_bucket_website_configuration.site.website_endpoint}"
}