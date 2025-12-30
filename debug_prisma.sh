#!/bin/bash
cd apps/backend
rm -rf ../../node_modules/.prisma
npx prisma generate
