import{r as g,R as e}from"./iframe-pfFaXb-B.js";import{B as s}from"./Brush-CMxTqo6M.js";import{R as B}from"./zIndexSlice-DxHOohK1.js";import{C as p}from"./ComposedChart-CYQfbOBM.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-DOBgfnW8.js";import{L as D}from"./LineChart-BuA9o-w0.js";import{R as m}from"./ReferenceLine-BgOiF_YY.js";import{C as d}from"./CartesianGrid-DnIzK54G.js";import{X as S}from"./XAxis-D0SJFLWW.js";import{Y as A}from"./YAxis-DKbrzCEP.js";import{L as R}from"./Legend-BugRKf2a.js";import{T as w}from"./Tooltip-B213JBeD.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-CGOAOsGv.js";import"./resolveDefaultProps-BgOpIhv5.js";import"./get-DkFe6FfX.js";import"./Text-DtY5sXKE.js";import"./ZIndexLayer-BaVMP4ph.js";import"./index-CEVetVr0.js";import"./index-Dr8FHHs0.js";import"./chartDataContext-D7vns0CT.js";import"./RechartsWrapper-QaWXtzsD.js";import"./axisSelectors-D83uifTx.js";import"./redux-toolkit.esm-BEi6OsD4.js";import"./viewport-CuoDSXvv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-S5gatU7K.js";import"./index-BRqYLPGB.js";import"./renderedTicksSlice-u7FP56AY.js";import"./index-Bav568o1.js";import"./fillDefinitions-RPiL7b9u.js";import"./zoomAnimationRegistry-FL8YPPs4.js";import"./getTicks-6EeLaPqc.js";import"./CategoricalChart-C9rNT7HF.js";import"./CartesianChart-Dk0sso9D.js";import"./once-Cymp7K-m.js";import"./Curve-D5dQVvUi.js";import"./types-CHKj8se9.js";import"./step-DWLU6zK8.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CogPqYYD.js";import"./dataEntryStyles-BIKPef7T.js";import"./Label-DfDQv7pG.js";import"./ActivePoints-7Qj3rg06.js";import"./Dot-Dj1eHJxj.js";import"./Symbols-BZf35w02.js";import"./symbol-DRlp77aa.js";import"./activeStyles-Df3JF5_x.js";import"./ErrorBarContext-BEkclVsP.js";import"./SetGraphicalItem-DBsa4NQr.js";import"./useIsDotOffScreen-B3sJngzs.js";import"./ActiveShapeUtils-Bg67g8DV.js";import"./useEffectiveDataKey-9fKqGhTa.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-Cmwdv9Sx.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-cdrEhEL7.js";import"./Rectangle-BgF7OTQ0.js";import"./util-Dxo8gN5i.js";import"./Sector-BJhIabTM.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var E,I,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...(K=(b=i.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,i as NoChartBrush,o as PanoramicBrush,qe as __namedExportsOrder,je as default};
