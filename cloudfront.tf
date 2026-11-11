resource "aws_cloudfront_distribution" "site" {
    origin {
        domain_name = aws_s3_bucket_website_configuration.site.website_endpoint
        origin_id = 
    }
}



resource "aws_cloudfront_distribution" "site" {
  origin {
    domain_name = ???  # your S3 website endpoint
    origin_id   = "s3-site-origin"
  }

  enabled             = true
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "s3-site-origin"

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}