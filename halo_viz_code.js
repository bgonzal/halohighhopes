/* ===========================================================
   HALO MMR LAB — Código de visualizaciones extraído (v14.0)
   37 llamadas Plotly.newPlot, agrupadas por pestaña.
   Utilidades compartidas que usan casi todas:
     darkLayout  -> layout base oscuro (colores, márgenes, hoverlabel)
     config      -> {responsive:true, displaylogo:false}
     num(v)      -> parse numérico seguro
     mean / std / lastN / fmt / signed  -> helpers
   Para experimentar: copiá una llamada, cambiá type/colores/trazas,
   y probala en un sandbox (jsfiddle/observable) con Plotly 2.35.
   =========================================================== */


/* ===================== Dashboard ===================== */

// [Dashboard] #chartMMRPressureRestore  ·  tipo: scatter
Plotly.newPlot('chartMMRPressureRestore',[
    {x,y:playerProxy,type:'scatter',mode:'lines',name:'MMR/ESR individual aprox.',line:{color:'#20CFFF',width:4},hovertemplate:'Partida %{x}<br>Individual aprox. %{y:.0f}<extra></extra>'},
    {x,y:enemyAvg,type:'scatter',mode:'lines',name:'MMR promedio equipo rival',line:{color:'#FFC13D',width:4},hovertemplate:'Partida %{x}<br>Rival team MMR %{y:.0f}<extra></extra>'},
    {x,y:csr,type:'scatter',mode:'lines',name:'CSR visible',line:{color:'rgba(255,255,255,.45)',width:2,dash:'dot'},hovertemplate:'Partida %{x}<br>CSR %{y:.0f}<extra></extra>'},
    {x,y:expectedMax,type:'scatter',mode:'lines',name:'Enemy Expected MAX',line:{color:'#FF3F61',width:2,dash:'dash'},hovertemplate:'Partida %{x}<br>Expected MAX %{y:.0f}<extra></extra>'},
    {x:[x[0],x[x.length-1]],y:[1500,1500],type:'scatter',mode:'lines',name:'Referencia Onyx 1500',line:{color:'#72FF5F',width:1,dash:'dot'},hoverinfo:'skip'}
  ], {
    ...darkLayout,
    margin:{t:20,l:60,r:26,b:56},
    xaxis:{title:'Últimas 100 partidas'},
    yaxis:{title:'Rating / MMR / CSR',range:[yMin,yMax]},
    hovermode:'x unified',
    legend:{orientation:'h',y:-.18}
  }, config);

// [Dashboard] #chartCSRWaterfallRestore  ·  tipo: waterfall
Plotly.newPlot('chartCSRWaterfallRestore', [{
    type:'waterfall',
    x:x,
    y:deltas,
    measure:deltas.map(_=>'relative'),
    text:deltas.map(v=>signed(v,0)),
    textposition:'outside',
    connector:{line:{color:'rgba(255,255,255,.28)'}},
    increasing:{marker:{color:'#72FF5F'}},
    decreasing:{marker:{color:'#FF3F61'}},
    totals:{marker:{color:'#20CFFF'}}
  }], {...darkLayout, margin:{t:20,l:55,r:20,b:46}, xaxis:{title:'Últimas 30 partidas'}, yaxis:{title:'ΔCSR'}}, config);

// [Dashboard] #chartMatrix  ·  tipo: line, scatter
Plotly.newPlot('chartMatrix',[{
    x:data.map(d=>d.wr),
    y:data.map(d=>d.delta),
    mode:'markers+text',
    type:'scatter',
    text:data.map(d=>d.name),
    textposition:'top center',
    marker:{
      size:data.map(d=>Math.max(15,Math.min(46,9+d.n*1.1))),
      color:data.map(d=>d.gap),
      colorscale:[[0,'#72ff5f'],[.5,'#ffc13d'],[1,'#ff3f61']],
      cmin:-maxP,cmax:maxP,
      line:{color:'rgba(255,255,255,.68)',width:1},
      colorbar:{title:'Presión'}
    },
    customdata:data.map(d=>[d.n,d.kd,d.gap]),
    hovertemplate:'%{text}<br>WR %{x:.1f}%<br>ΔCSR %{y:+.2f}<br>Partidas %{customdata[0]}<br>KD %{customdata[1]:.2f}<br>Presión %{customdata[2]:+.0f}<extra></extra>'
  }],{...darkLayout,margin:{t:22,l:58,r:22,b:54},xaxis:{title:'Win rate %',range:[0,100]},yaxis:{title:'ΔCSR promedio',zeroline:true,zerolinecolor:'rgba(255,255,255,.42)'},shapes:[{type:'line',xref:'x',x0:50,x1:50,yref:'paper',y0:0,y1:1,line:{dash:'dot',color:'rgba(255,255,255,.30)'}},{type:'line',xref:'paper',x0:0,x1:1,yref:'y',y0:0,y1:0,line:{dash:'dot',color:'rgba(255,255,255,.30)'}}],annotations:[{x:80,y:Math.max(1,...data.map(d=>d.delta)),text:'Fortaleza',showarrow:false,font:{color:'#72ff5f'}},{x:22,y:Math.min(-1,...data.map(d=>d.delta)),text:'Tarea',showarrow:false,font:{color:'#ff3f61'}}]},config);

// [Dashboard] #chartCSRTrend  ·  tipo: scatter
Plotly.newPlot('chartCSRTrend',[
    {x,y:csr,type:'scatter',mode:'lines',name:'CSR visible',line:{color:'#20cfff',width:4},hovertemplate:'Partida %{x}<br>CSR %{y:.0f}<extra></extra>'},
    {x,y:mov,type:'scatter',mode:'lines',name:'Media móvil 10',line:{color:'#ffc13d',width:3,dash:'dash'},hovertemplate:'Partida %{x}<br>Media %{y:.1f}<extra></extra>'},
    {x:[x[0],x[x.length-1]],y:[1500,1500],type:'scatter',mode:'lines',name:'Onyx 1500',line:{color:'#72ff5f',width:1,dash:'dot'},hoverinfo:'skip'}
  ],{...darkLayout,margin:{t:22,l:55,r:22,b:48},xaxis:{title:'Últimas 100'},yaxis:{title:'CSR',range:[Math.min(...all)-35,Math.max(...all)+45]}},config);

/* ===================== ADN competitivo ===================== */

// [ADN competitivo] #adnRoleDist  ·  tipo: bar
Plotly.newPlot('adnRoleDist',[{type:'bar',x:labels,y:vals,text:vals.map(v=>`${v}%`),textposition:'auto',marker:{color:labels.map((_,i)=>i)}}],{...darkLayout,showlegend:false,yaxis:{title:'Partidas'},xaxis:{title:'Rol dominante'},margin:{t:20,l:50,r:20,b:80}},config);

// [ADN competitivo] #adnTimeline  ·  tipo: scatter
Plotly.newPlot('adnTimeline',[{
    x:last.map(r=>r._i),
    y:last.map(r=>roleColor[String(r.role_primary||'').toLowerCase()]||0),
    mode:'markers',
    type:'scatter',
    marker:{size:10,color:last.map(r=>roleColor[String(r.role_primary||'').toLowerCase()]||0),colorscale:'Viridis'},
    text:last.map(r=>`#${r._i} · ${r.map_clean} · ${r.mode_clean}<br>${normalizedLabel(r.role_primary)} / ${normalizedLabel(r.role_secondary)}<br>Confianza ${fmt(r.role_confidence,2)}`),
    hovertemplate:'%{text}<extra></extra>'
  }],{...darkLayout,yaxis:{tickvals:[1,2,3,4,5,6],ticktext:['Slayer','Support','Objective','Survival','Pressure','Polyvalent'],title:'Rol'},xaxis:{title:'Partida cronológica'},margin:{t:20,l:90,r:20,b:55}},config);

/* ===================== Trabajo de sombra ===================== */

// [Trabajo de sombra] #shadowProgressChart  ·  tipo: table
Plotly.newPlot('shadowProgressChart',[{
      type:'table',
      header:{values:['Etapa','Partidas','WR','ΔCSR','KD','Deaths','PSR−ESR','Presión','Rol'],align:'left',fill:{color:'#10263c'},font:{color:'#eaf7ff',size:12}},
      cells:{values:[
        stages.map(s=>s.name),
        stages.map(s=>s.label),
        stages.map(s=>fmt(s.stats.wr,1)+'%'),
        stages.map(s=>signed(s.stats.csrDelta,0)),
        stages.map(s=>fmt(s.stats.kd,2)),
        stages.map(s=>fmt(s.stats.deaths,1)),
        stages.map(s=>signed(s.stats.psr,1)),
        stages.map(s=>signed(s.stats.pressure,0)),
        stages.map(s=>normalizedLabel(s.stats.role))
      ],align:'left',fill:{color:'rgba(255,255,255,.035)'},font:{color:'#eaf7ff',size:12},height:30}
    }],{...darkLayout,margin:{t:15,l:10,r:10,b:10}},config);

/* ===================== VAR ===================== */

// [VAR] #varMatrix  ·  tipo: heatmap
Plotly.newPlot('varMatrix',[{
    z:cats.map(c=>[mat[c].Win,mat[c].Loss]),
    x:['Ganó real','Perdió real'],
    y:cats,
    type:'heatmap',
    colorscale:[[0,'#09111f'],[.5,'#176d8a'],[1,'#ffc13d']],
    text:cats.map(c=>[mat[c].Win,mat[c].Loss]),
    texttemplate:'%{text}',
    hovertemplate:'Lectura %{y}<br>%{x}: %{z}<extra></extra>'
  }],{...darkLayout,margin:{t:20,l:80,r:30,b:60},xaxis:{title:'Resultado real'},yaxis:{title:'Lectura VAR previa'}},config);

/* ===================== Diagnóstico ===================== */

// [Diagnóstico] #diagPressureChart  ·  tipo: bar, scatter
Plotly.newPlot('diagPressureChart',[
    {x:pGroups.map(g=>normalizedLabel(g.label)),y:pGroups.map(g=>g.wr),name:'WR %',type:'bar'},
    {x:pGroups.map(g=>normalizedLabel(g.label)),y:pGroups.map(g=>g.psr),name:'PSR−ESR',type:'scatter',mode:'lines+markers',yaxis:'y2'}
  ],{...darkLayout,yaxis:{title:'WR %'},yaxis2:{title:'PSR−ESR',overlaying:'y',side:'right'},xaxis:{title:'Etiqueta de presión'},margin:{t:20,l:55,r:55,b:90}},config);

// [Diagnóstico] #diagTiltChart  ·  tipo: bar, scatter
Plotly.newPlot('diagTiltChart',[
    {x,y:csr,type:'bar',name:'ΔCSR'},
    {x,y:tiltS,type:'scatter',mode:'lines+markers',name:'Tilt risk',yaxis:'y2'}
  ],{...darkLayout,yaxis:{title:'ΔCSR'},yaxis2:{title:'Tilt risk',overlaying:'y',side:'right'},xaxis:{title:'Partida'},margin:{t:20,l:55,r:55,b:55}},config);

/* ===================== 1:1 Rival ===================== */

// [1:1 Rival] #duelRadar  ·  tipo: scatterpolar
Plotly.newPlot('duelRadar',[
    {type:'scatterpolar',r:axes.map(k=>A.scores[k]),theta:axes.map(axis),fill:'toself',name:A.player,line:{width:3,color:'#39d6ff'},fillcolor:'rgba(57,214,255,.18)'},
    {type:'scatterpolar',r:axes.map(k=>B.scores[k]),theta:axes.map(axis),fill:'toself',name:B.player,line:{width:3,color:'#ff6b8f'},fillcolor:'rgba(255,107,143,.18)'}
  ],{...darkLayout,polar:{bgcolor:'rgba(0,0,0,0)',radialaxis:{visible:true,range:[0,100],gridcolor:'rgba(255,255,255,.12)',linecolor:'rgba(255,255,255,.12)'},angularaxis:{gridcolor:'rgba(255,255,255,.10)',linecolor:'rgba(255,255,255,.10)'}},margin:{t:25,l:35,r:35,b:35}},config);

// [1:1 Rival] #duelBars  ·  tipo: bar
Plotly.newPlot('duelBars',[
    {y:metrics.map(m=>m[0]),x:metrics.map(m=>m[1]),type:'bar',orientation:'h',name:A.player,marker:{color:'#39d6ff'}},
    {y:metrics.map(m=>m[0]),x:metrics.map(m=>m[2]),type:'bar',orientation:'h',name:B.player,marker:{color:'#ff6b8f'}}
  ],{...darkLayout,barmode:'group',xaxis:{title:'Valor comparado'},margin:{t:25,l:90,r:30,b:45}},config);

/* ===================== Mechanics Lab ===================== */

// [Mechanics Lab] #chartDamageEconomyTimeline  ·  tipo: line, scatter
Plotly.newPlot('chartDamageEconomyTimeline',[
    {x,y:rollMean(exit,10),type:'scatter',mode:'lines',name:'Daño que sale (tendencia)',line:{color:'#7cff6b',width:4},hovertemplate:'Partida %{x}<br>Daño que sale %{y:.0f}<extra></extra>'},
    {x,y:rollMean(dil,10),type:'scatter',mode:'lines',name:'Daño diluido (tendencia)',line:{color:'#ff5d73',width:3},hovertemplate:'Partida %{x}<br>Daño diluido %{y:.0f}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Partida'},yaxis:{title:'Score 0–100 (promedio móvil 10)',range:[0,100]},legend:{orientation:'h',y:-.2},shapes:[{type:'line',xref:'paper',yref:'y',x0:0,x1:1,y0:50,y1:50,line:{color:'rgba(255,255,255,.18)',dash:'dot'}}]},config);

// [Mechanics Lab] #chartDamageEconomyAggro  ·  tipo: scatter
Plotly.newPlot('chartDamageEconomyAggro',[
    {x,y:rollMean(aggro,10),type:'scatter',mode:'lines',name:'Agresión rentable (tendencia)',line:{color:'#ffc857',width:4},hovertemplate:'Partida %{x}<br>Agresión rentable %{y:.0f}<extra></extra>'},
    {x,y:rollMean(tax,10),type:'scatter',mode:'lines',name:'Impuesto de agresión (tendencia)',line:{color:'#ff5d73',width:3,dash:'dash'},hovertemplate:'Partida %{x}<br>Impuesto %{y:.0f}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Partida'},yaxis:{title:'Score 0–100 (promedio móvil 10)',range:[0,100]},legend:{orientation:'h',y:-.2}},config);

// [Mechanics Lab] #chartDamageEconomyScatter  ·  tipo: scatter
Plotly.newPlot('chartDamageEconomyScatter',[
      {x:[x0,x1],y:[lineY[0]+o.sigma,lineY[1]+o.sigma],mode:'lines',line:{width:0},hoverinfo:'skip',showlegend:false},
      {x:[x0,x1],y:[lineY[0]-o.sigma,lineY[1]-o.sigma],mode:'lines',fill:'tonexty',fillcolor:'rgba(127,217,255,.08)',line:{width:0},hoverinfo:'skip',showlegend:false},
      {x:[x0,x1],y:lineY,mode:'lines',name:'kills esperados',line:{color:'#7fd9ff',width:3,dash:'dash'},hovertemplate:'esperado<extra></extra>'},
      {x:xs,y:ys,text:txt,type:'scatter',mode:'markers',name:'partidas',marker:{size:9,color:col,opacity:.82,line:{color:'#0a0f14',width:.3}},hovertemplate:'%{text}<extra></extra>'}
    ],{...darkLayout,xaxis:{title:'Daño'},yaxis:{title:'Kills'},legend:{orientation:'h',y:-.2},annotations:[{xref:'paper',yref:'paper',x:0.02,y:0.98,xanchor:'left',text:'R²='+o.r2.toFixed(2)+' · cada 1000 daño ≈ '+(o.b*1000).toFixed(1)+' kills',showarrow:false,font:{size:11,color:'#cfe3ef'},bgcolor:'rgba(11,28,46,.7)'}]},config);

// [Mechanics Lab] #chartMlFunnel  ·  tipo: funnel
Plotly.newPlot('chartMlFunnel',[{type:'funnel',y:['Tiros','Impactos','Kills + Assists','Kills'],x:[aSf,aSh,aKa,aK],textinfo:'value+percent initial',marker:{color:['#33d1ff','#7fd9ff','#ffc857','#7cff6b']},hovertemplate:'%{y}: %{x:.0f}<extra></extra>'}],{...darkLayout,margin:{t:14,l:120,r:24,b:24}},config);

// [Mechanics Lab] #chartMlQuadrant  ·  tipo: line, scatter
Plotly.newPlot('chartMlQuadrant',[mlTrendTrace(q.map(p=>p.x),q.map(p=>p.y),'#7fd9ff'),{x:q.map(p=>p.x),y:q.map(p=>p.y),text:q.map(p=>p.txt),type:'scatter',mode:'markers',marker:{size:9,color:q.map(p=>p.win?'#7cff6b':'#ff5d73'),opacity:.72,line:{color:'#eaf7ff',width:.3}},hovertemplate:'%{text}<extra></extra>'}],{...darkLayout,xaxis:{title:'Impuesto de agresión →',range:[0,100]},yaxis:{title:'Daño que sale →',range:[0,100]},showlegend:false,shapes:[{type:'line',x0:50,x1:50,y0:0,y1:100,line:{color:'rgba(255,255,255,.15)',dash:'dot'}},{type:'line',x0:0,x1:100,y0:50,y1:50,line:{color:'rgba(255,255,255,.15)',dash:'dot'}}],annotations:[{x:25,y:95,text:'rentable',showarrow:false,font:{size:10,color:'#7cff6b'}},{x:78,y:8,text:'cara',showarrow:false,font:{size:10,color:'#ff5d73'}}]},config);

// [Mechanics Lab] #chartMlPrevent  ·  tipo: scatter
Plotly.newPlot('chartMlPrevent',[mlTrendTrace(pp.map(p=>p.x),pp.map(p=>p.y),'#7fd9ff'),{x:pp.map(p=>p.x),y:pp.map(p=>p.y),text:pp.map(p=>p.txt),type:'scatter',mode:'markers',marker:{size:9,color:pp.map(p=>p.csr),colorscale:[[0,'#ff5d73'],[.5,'#ffc857'],[1,'#7cff6b']],cmin:-8,cmax:8,opacity:.8,line:{color:'#eaf7ff',width:.3},colorbar:{title:'ΔCSR'}},hovertemplate:'%{text}<extra></extra>'}],{...darkLayout,xaxis:{title:'Daño que sale →',range:[0,100]},yaxis:{title:'Muerte prevenible (señal) →',range:[0,100]},showlegend:false},config);

// [Mechanics Lab] #chartMlBandit  ·  tipo: indicator
Plotly.newPlot('chartMlBandit',[{type:'indicator',mode:'gauge+number',value:Math.round(bandit),number:{suffix:''},gauge:{axis:{range:[0,100]},bar:{color:bandit>=55?'#7cff6b':bandit>=42?'#ffc857':'#ff5d73'},steps:[{range:[0,42],color:'rgba(255,93,115,.18)'},{range:[42,55],color:'rgba(255,200,87,.18)'},{range:[55,100],color:'rgba(124,255,107,.18)'}]}}],{...darkLayout,margin:{t:20,l:24,r:24,b:10}},config);

// [Mechanics Lab] #chartMlR2  ·  tipo: bar
Plotly.newPlot('chartMlR2',[{type:'bar',orientation:'h',y:items.map(i=>i[0]),x:items.map(i=>i[1]),marker:{color:items.map(i=>i[1]>=.4?'#7cff6b':i[1]>=.15?'#ffc857':'#ff5d73')},text:items.map(i=>'R²='+i[1].toFixed(2)),textposition:'outside',hovertemplate:'%{y}<br>R² %{x:.2f}<extra></extra>'}],{...darkLayout,xaxis:{title:'R² (0 = no explica · 1 = explica todo)',range:[0,1]},margin:{l:170,t:10,r:46,b:42}},config);

// [Mechanics Lab] #chartMlDeathDrivers  ·  tipo: bar
Plotly.newPlot('chartMlDeathDrivers',[{type:'bar',orientation:'h',y:dvals.map(i=>i[0]),x:dvals.map(i=>i[1]),marker:{color:dvals.map(i=>i[1]>=0?'#ff5d73':'#7cff6b')},text:dvals.map(i=>(i[1]>=0?'+':'')+i[1].toFixed(2)),textposition:'outside',hovertemplate:'%{y}<br>r %{x:.2f}<extra></extra>'}],{...darkLayout,xaxis:{title:'Correlación con tus muertes (+ = te mata más)',range:[-1,1]},margin:{l:160,t:10,r:46,b:42}},config);

// [Mechanics Lab] #chartMechanicsAccuracy  ·  tipo: scatter
Plotly.newPlot('chartMechanicsAccuracy',[
    {x,y:acc,type:'scatter',mode:'markers',name:'Accuracy por partida',marker:{color:'rgba(51,209,255,.45)',size:5},hovertemplate:'Partida %{x}<br>Accuracy %{y:.1f}%<extra></extra>'},
    {x,y:acc10,type:'scatter',mode:'lines',name:'Tendencia (rolling 10)',line:{color:'#33d1ff',width:4},hovertemplate:'Partida %{x}<br>Tendencia %{y:.1f}%<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Partida'},yaxis:{title:'Accuracy %'},legend:{orientation:'h',y:-.2}},config);

// [Mechanics Lab] #chartMechanicsClosing  ·  tipo: scatter
Plotly.newPlot('chartMechanicsClosing',[
    {x,y:close,type:'scatter',mode:'lines',name:'Cierre (sube = bien)',line:{color:'#7cff6b',width:4},hovertemplate:'Partida %{x}<br>Cierre %{y:.0f}<extra></extra>'},
    {x,y:lastRisk,type:'scatter',mode:'lines',name:'Riesgo último tiro (baja = bien)',line:{color:'#ff5d73',width:3,dash:'dash'},hovertemplate:'Partida %{x}<br>Riesgo último tiro %{y:.0f}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Partida'},yaxis:{title:'Score 0–100',range:[0,100]},legend:{orientation:'h',y:-.2}},config);

// [Mechanics Lab] #chartMechanicsScatter  ·  tipo: scatter
Plotly.newPlot('chartMechanicsScatter',[
    {x:scatter.map(p=>p.x),y:scatter.map(p=>p.y),text:scatter.map(p=>p.txt),type:'scatter',mode:'markers',name:'Partidas',marker:{size:scatter.map(p=>p.mvp?14:8),color:scatter.map(p=>p.win?'#7cff6b':'#ff5d73'),opacity:.75,line:{color:'#eaf7ff',width:scatter.map(p=>p.mvp?1.5:.2)}},hovertemplate:'%{text}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Damage per kill'},yaxis:{title:'Kills por 1000 daño'},showlegend:false},config);

// [Mechanics Lab] #chartMechanicsVolatility  ·  tipo: rect, scatter
Plotly.newPlot('chartMechanicsVolatility',[
    {x,y:volAim,type:'scatter',mode:'lines',name:'Volatilidad de tu puntería',line:{color:'#33d1ff',width:3},hovertemplate:'Partida %{x}<br>Volatilidad %{y:.1f}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Partida'},yaxis:{title:'Volatilidad (menor = más estable)'},showlegend:false,shapes:[{type:'rect',xref:'paper',yref:'y',x0:0,x1:1,y0:0,y1:3.5,fillcolor:'rgba(124,255,107,.10)',line:{width:0}}],annotations:[{xref:'paper',x:0.01,y:3.5,yanchor:'bottom',text:'zona estable',showarrow:false,font:{size:10,color:'#7cff6b'}}]},config);

// [Mechanics Lab] #chartMechanicsMVP  ·  tipo: bar, line, scatter
Plotly.newPlot('chartMechanicsMVP',[
    {x,y:share,type:'bar',name:'Tu % de aporte',marker:{color:shareCol,opacity:.72},customdata:recent.map(r=>[r.csr_delta,r.personal_score]),hovertemplate:'Partida %{x}<br>Aporte %{y:.1f}% del equipo<br>Score %{customdata[1]:.0f} · ΔCSR %{customdata[0]:+.0f}<extra></extra>'},
    {x,y:mvpStar,type:'scatter',mode:'markers',name:'MVP candidate (proxy)',marker:{symbol:'star',size:14,color:'#ffc857',line:{color:'#fff',width:1}},customdata:recent.map(r=>[r.mvp_candidate_score,r.mvp_candidate_reason]),hovertemplate:'Partida %{x}<br>Aporte %{y:.1f}%<br>MVP score %{customdata[0]:.0f}<br>%{customdata[1]}<extra></extra>'}
  ],{...darkLayout,xaxis:{title:'Últimas 100'},yaxis:{title:'% de puntos del equipo'},legend:{orientation:'h',y:-.2},shapes:[{type:'line',xref:'paper',yref:'y',x0:0,x1:1,y0:25,y1:25,line:{color:'rgba(255,255,255,.35)',dash:'dot'}}],annotations:[{xref:'paper',x:0.005,y:25,yanchor:'bottom',text:'aporte parejo (~25%)',showarrow:false,font:{size:10,color:'#9fb6c4'}}]},config);

// [Mechanics Lab] #chartMechanicsNetwork  ·  tipo: scatter
Plotly.newPlot('chartMechanicsNetwork',[
    {x:edgeX,y:edgeY,type:'scatter',mode:'lines',hoverinfo:'skip',line:{color:'rgba(255,255,255,.18)',width:1}},
    {x:[0],y:[0],type:'scatter',mode:'markers+text',text:[player],textposition:'bottom center',name:'Jugador',marker:{size:28,color:'#ffc857',line:{color:'#fff',width:1.5}},hovertemplate:`${player}<extra></extra>`},
    {x:xs,y:ys,type:'scatter',mode:'markers+text',text:nodes.map(n=>n.name),textposition:'top center',name:'Lobby graph',marker:{size:nodes.map(n=>Math.min(30,9+n.n*2.2)),color:nodes.map(n=>n.type==='Rival'?'#ff5d73':'#33d1ff'),opacity:.86,line:{color:'#eaf7ff',width:.6}},customdata:nodes.map(n=>[n.type,n.n]),hovertemplate:'%{text}<br>%{customdata[0]} frecuente<br>Partidas: %{customdata[1]}<extra></extra>'}
  ],{...darkLayout,xaxis:{visible:false,range:[-1.7,1.7]},yaxis:{visible:false,range:[-1.45,1.45]},showlegend:false,margin:{t:20,l:10,r:10,b:10}},config);

/* ===================== Horarios ===================== */

// [Horarios] #chartHorarioDia  ·  tipo: bar
Plotly.newPlot('chartHorarioDia',[{
    x:byDay.map(d=>d.lb),y:byDay.map(d=>d.wr),type:'bar',
    marker:{color:byDay.map(d=>wrCol(d.wr))},
    text:byDay.map(d=>d.n?('n='+d.n):''),textposition:'outside',
    customdata:byDay.map(d=>[d.n,d.csr]),
    hovertemplate:'%{x}<br>WR %{y:.1f}%<br>Partidas %{customdata[0]}<br>ΔCSR %{customdata[1]:+.2f}<extra></extra>'
  }],{...darkLayout,yaxis:{title:'Win rate %',range:[0,100]},xaxis:{title:'Día'},showlegend:false},config);

// [Horarios] #chartHorarioFranja  ·  tipo: bar
Plotly.newPlot('chartHorarioFranja',[{
    x:byFr.map(f=>f.lb+' ('+f.rng+')'),y:byFr.map(f=>f.wr),type:'bar',
    marker:{color:byFr.map(f=>wrCol(f.wr))},
    text:byFr.map(f=>f.n?('n='+f.n):''),textposition:'outside',
    customdata:byFr.map(f=>[f.n,f.csr]),
    hovertemplate:'%{x}<br>WR %{y:.1f}%<br>Partidas %{customdata[0]}<br>ΔCSR %{customdata[1]:+.2f}<extra></extra>'
  }],{...darkLayout,yaxis:{title:'Win rate %',range:[0,100]},xaxis:{title:'Franja'},showlegend:false},config);

// [Horarios] #chartHorarioHeat  ·  tipo: heatmap
Plotly.newPlot('chartHorarioHeat',[{
    z,x:dayLabels,y:franjas.map(f=>f[0]),type:'heatmap',
    text:tx,texttemplate:'%{text}',textfont:{size:11,color:'#0a0f14'},
    colorscale:[[0,'#ff5d73'],[0.5,'#ffc857'],[1,'#7cff6b']],zmin:20,zmax:80,
    hovertemplate:'%{y} · %{x}<br>WR %{z:.0f}%<extra></extra>',
    colorbar:{title:'WR %'}
  }],{...darkLayout,xaxis:{title:'Día',side:'top'},yaxis:{title:'Franja',autorange:'reversed'}},config);

/* ===================== Avanzado ===================== */

// [Avanzado] #chartPressure  ·  tipo: scatter
Plotly.newPlot('chartPressure',[{x,y:csr,type:'scatter',mode:'lines',name:'CSR visible',line:{color:'#33d1ff',width:4},hovertemplate:'Partida %{x}<br>CSR %{y:.0f}<extra></extra>'},{x,y,type:'scatter',mode:'lines',name:label,line:{color:'#ffc857',width:3,dash},hovertemplate:`Partida %{x}<br>${label} %{y:.0f}<extra></extra>`},{x:[x[0],x[x.length-1]],y:[1500,1500],type:'scatter',mode:'lines',name:'Onyx 1500',line:{color:'#7cff6b',width:1,dash:'dot'},hoverinfo:'skip'}],{...darkLayout,xaxis:{title:'Últimas 100'},yaxis:{title:'CSR / presión',range:[ymin,ymax]}},config)}

// [Avanzado] #?  ·  tipo: bar
Plotly.newPlot(id,[{y:items.map(x=>x.name).reverse(),x:items.map(x=>x.wr).reverse(),type:'bar',orientation:'h',text:items.map(x=>`${x.wr.toFixed(0)}%`).reverse(),textposition:'outside',marker:{color:items.map(x=>x.wr>=55?'#7cff6b':x.wr>=48?'#ffc857':'#ff5d73').reverse()},customdata:items.map(x=>[x.n,x.delta,x.gap,x.kd]).reverse(),hovertemplate:'%{y}<br>WR %{x:.1f}%<br>Partidas %{customdata[0]}<br>ΔCSR %{customdata[1]:+.2f}<br>Gap %{customdata[2]:+.0f}<br>KD %{customdata[3]:.2f}<extra></extra>'}],{...darkLayout,margin:{t:12,l:118,r:42,b:44},xaxis:{title:'Win rate %',range:[0,100]},yaxis:{automargin:true},showlegend:false},config)}

// [Avanzado] #chartMmrSandbox  ·  tipo: bar
Plotly.newPlot('chartMmrSandbox',[{
      x:labels,y:vals,type:'bar',
      marker:{color:vals.map(v=>v>=0?'#72ff5f':'#ff3f61')},
      text:vals.map(v=>signed(v,1)),textposition:'outside',
      hovertemplate:'%{x}<br>Contribución %{y:+.1f}<extra></extra>'
    }],{...darkLayout,margin:{t:24,l:55,r:25,b:55},yaxis:{title:'Ajuste promedio'}},config);

// [Avanzado] #chartMmrSandbox  ·  tipo: scatter
Plotly.newPlot('chartMmrSandbox',[{
      x:csr,y:adjusted,type:'scatter',mode:'markers',
      marker:{size:10,color:sample.map(r=>r.csr_delta),colorscale:[[0,'#ff3f61'],[.5,'#ffc13d'],[1,'#72ff5f']],showscale:true,colorbar:{title:'ΔCSR'}},
      text:sample.map(r=>`${r.map_clean} · ${r.mode_clean}`),
      hovertemplate:'%{text}<br>CSR %{x:.0f}<br>Proxy ajustado %{y:.0f}<extra></extra>'
    },{
      x:[Math.min(...csr),Math.max(...csr)],y:[Math.min(...csr),Math.max(...csr)],type:'scatter',mode:'lines',name:'Alineado',line:{dash:'dot',color:'rgba(255,255,255,.45)'}
    }],{...darkLayout,margin:{t:24,l:58,r:25,b:55},xaxis:{title:'CSR visible'},yaxis:{title:'MMR proxy ajustado'}},config);

// [Avanzado] #chartMmrSandbox  ·  tipo: scatter
Plotly.newPlot('chartMmrSandbox',[
    {x,y:csr,type:'scatter',mode:'lines',name:'CSR visible',line:{color:'#ffffff',width:2,dash:'dot'}},
    {x,y:baseSeries,type:'scatter',mode:'lines',name:'MMR/ESR proxy base',line:{color:'#20cfff',width:3}},
    {x,y:adjusted,type:'scatter',mode:'lines',name:'Proxy ajustado sandbox',line:{color:'#ffc13d',width:4}},
    {x:[x[0],x[x.length-1]],y:[1500,1500],type:'scatter',mode:'lines',name:'Onyx 1500',line:{color:'#72ff5f',width:1,dash:'dot'},hoverinfo:'skip'}
  ],{...darkLayout,margin:{t:24,l:58,r:25,b:55},xaxis:{title:'Partida cronológica'},yaxis:{title:'CSR / proxy'},hovermode:'x unified'},config);

// [Avanzado] #chartPnl  ·  tipo: bar, scatter
Plotly.newPlot('chartPnl',[{x,y:d,type:'bar',name:'ΔCSR',marker:{color:d.map(v=>v>=0?'#7cff6b':'#ff5d73')}},{x,y:cum,type:'scatter',mode:'lines+markers',name:'Neto',line:{color:'#33d1ff',width:3}}],{...darkLayout,xaxis:{title:'Últimas 60'},yaxis:{title:'CSR'}},config);

// [Avanzado] #chartHist  ·  tipo: histogram
Plotly.newPlot('chartHist',[{x:recent.filter(r=>(r.outcome||'').toLowerCase()==='win').map(r=>r.csr_delta),type:'histogram',name:'Wins',marker:{color:'#7cff6b'},opacity:.72,nbinsx:12},{x:recent.filter(r=>(r.outcome||'').toLowerCase()!=='win').map(r=>r.csr_delta),type:'histogram',name:'Losses',marker:{color:'#ff5d73'},opacity:.72,nbinsx:12}],{...darkLayout,barmode:'overlay',xaxis:{title:'ΔCSR'},yaxis:{title:'Frecuencia'}},config)}