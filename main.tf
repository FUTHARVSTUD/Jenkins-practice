terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "ap-south-1"   # Mumbai region
}

resource "aws_instance" "demo" {
  ami           = "ami-0dee22c13ea7a9a67" 
  instance_type = "t3.micro"
  key_name      = "key_pair_personal"     

  tags = {
    Name = "Terraform-Ansible-fordeployment"
  }

  provisioner "local-exec" {
    command = "echo ${self.public_ip} > public_ip.txt"
  }
}

output "public_ip" {
  value = aws_instance.demo.public_ip
}