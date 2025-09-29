# ========================================
# TESTES DE EVENTOS
# ========================================

# 1. Buscar todos os eventos
curl http://localhost:5000/api/events

# 2. Filtrar por ano (1650)
curl "http://localhost:5000/api/events?year=1650"

# 3. Filtrar por bounding box (Europa)
curl "http://localhost:5000/api/events?bbox=-10,35,30,60"

# 4. Filtrar por clãs
curl "http://localhost:5000/api/events?clans=Ventrue,Toreador"

# 5. Filtrar por tags
curl "http://localhost:5000/api/events?tags=political"

# 6. Criar novo evento
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Batalha de Praga",
    "location": {
      "type": "Point",
      "coordinates": [14.4378, 50.0755]
    },
    "date_start": 1620,
    "date_end": 1620,
    "clans": ["Tzimisce", "Tremere"],
    "tags": ["battle", "war"],
    "summary": "Conflito durante a Guerra dos Trinta Anos"
  }'

# 7. Buscar evento específico (substitua ID_DO_EVENTO)
curl http://localhost:5000/api/events/ID_DO_EVENTO

# 8. Atualizar evento (substitua ID_DO_EVENTO)
curl -X PUT http://localhost:5000/api/events/ID_DO_EVENTO \
  -H "Content-Type: application/json" \
  -d '{"summary": "Resumo atualizado"}'

# 9. Deletar evento (substitua ID_DO_EVENTO)
curl -X DELETE http://localhost:5000/api/events/ID_DO_EVENTO

# ========================================
# TESTES DE TERRITÓRIOS
# ========================================

# 10. Buscar todos os territórios
curl http://localhost:5000/api/territories

# 11. Filtrar por ano
curl "http://localhost:5000/api/territories?year=1650"

# 12. Filtrar por clã
curl "http://localhost:5000/api/territories?clan=Ventrue"

# 13. Criar novo território
curl -X POST http://localhost:5000/api/territories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Domínio de Praga",
    "geometry": {
      "type": "Polygon",
      "coordinates": [[
        [14.3, 50.0],
        [14.6, 50.0],
        [14.6, 50.2],
        [14.3, 50.2],
        [14.3, 50.0]
      ]]
    },
    "clan": "Tzimisce",
    "date_start": 1400,
    "date_end": 1700,
    "color": "#8b0000"
  }'



  executar testes:
  # 1. Iniciar o servidor
cd backend
npm run dev

# 2. Em outro terminal, testar health check
curl http://localhost:5000/api/health

# Saída esperada:
# {"status":"ok","message":"VTM Timeline Atlas API is running"}

# 3. Testar listagem de eventos
curl http://localhost:5000/api/events

# Saída esperada: GeoJSON FeatureCollection com 4 eventos

# 4. Testar filtro por ano
curl "http://localhost:5000/api/events?year=1650"

# Saída esperada: Apenas eventos ativos em 1650 (Camarilla e Corte de Paris)

# 5. Testar criação de evento
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teste",
    "location": {"type": "Point", "coordinates": [0, 0]},
    "date_start": 2000,
    "clans": ["Nosferatu"]
  }'

# Saída esperada: GeoJSON Feature do novo evento com _id gerado


=-=-=-=
? Checklist de Verificação
Backend Funcional:

 Servidor inicia sem erros (npm run dev)
 /api/health retorna status ok
 /api/events retorna GeoJSON FeatureCollection
 /api/territories retorna GeoJSON FeatureCollection

Filtros de Eventos:

 Filtro year retorna apenas eventos no período especificado
 Filtro bbox retorna eventos dentro da área geográfica
 Filtro clans retorna eventos dos clãs especificados
 Filtro tags retorna eventos com as tags especificadas
 Filtros combinados funcionam corretamente

CRUD de Eventos:

 GET /api/events/:id retorna evento específico
 POST /api/events cria novo evento e retorna GeoJSON
 PUT /api/events/:id atualiza evento existente
 DELETE /api/events/:id remove evento

CRUD de Territórios:

 GET /api/territories/:id retorna território específico
 POST /api/territories cria novo território
 PUT /api/territories/:id atualiza território
 DELETE /api/territories/:id remove território

Validações:

 Retorna erro 400 para dados inválidos
 Retorna erro 404 para IDs inexistentes
 Retorna erro 500 com mensagem clara em caso de falha