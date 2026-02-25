#!/usr/bin/env bash
target=$((RANDOM % 10 + 1))
guess=""
while true; do
  read -p "Guess a number from 1 to 10: " guess
  if [[ "$guess" -eq "$target" ]]; then
    echo "Correct! Good job!"
    exit 0
  elif [[ "$guess" -gt "$target" ]]; then
    echo "Wrong guess! Too High!"
  else
    echo "Wrong guess! Too Low!"
  fi
done
