#!/bin/zsh
cd "${0:A:h}"
export PATH="$HOME/.nvm/versions/node/v24.19.0/bin:$PATH"
exec caffeinate -i node movil.cjs
