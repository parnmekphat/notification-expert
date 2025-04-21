#!/bin/bash
echo "🔧 Fixing permissions for all files (inside EAS Build container)..."
chmod -R u+rwX,go+rwX .
