#!/bin/bash
cd "$(dirname "$0")/.."

echo "Available buckets"
aws s3 ls

echo "Create S3:jordanlovesu"
aws s3 mb s3://jordanlovesu --region ap-southeast-1

echo "S3:jordanlovesu: Disable block public access"
aws s3api put-public-access-block --bucket jordanlovesu --public-access-block-configuration "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

echo "S3:jordanlovesu: Enable static web hosting"
aws s3 website s3://jordanlovesu --index-document index.html --error-document index.html

echo "S3:jordanlovesu: Setup policy file"
aws s3api put-bucket-policy --bucket jordanlovesu --policy file://infrastructure/bucket-policy.json

echo "S3:jordanlovesu: Push to S3"
aws s3 sync ./src s3://jordanlovesu

echo "Done! Visit: http://jordanlovesu.s3-website-ap-southeast-1.amazonaws.com"