import{r as g,R as e}from"./iframe-V2kFFY6J.js";import{B as i}from"./Brush-DQlDcOR6.js";import{R as B}from"./zIndexSlice-C0pZPWvV.js";import{C as p}from"./ComposedChart-AIvyRZmQ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-BO2tW6Me.js";import{L as D}from"./LineChart-Cu5nYpKH.js";import{R as m}from"./ReferenceLine-BGO7VHL7.js";import{C as d}from"./CartesianGrid-BxOle2aU.js";import{X as S}from"./XAxis-Dopdff5G.js";import{Y as A}from"./YAxis-Di_g4gIS.js";import{L as R}from"./Legend-BNOVAmLQ.js";import{T as w}from"./Tooltip-DLHppYMV.js";import"./preload-helper-Dp1pzeXC.js";import"./axisSelectors-CTsOTVr5.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./get-DkFe6FfX.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./Layer-Cxat3rQz.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./chartDataContext-CjPmHj3G.js";import"./fillDefinitions-gzoYfmjt.js";import"./CategoricalChart-CNGnL-NO.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./RechartsWrapper-DOxC-wDd.js";import"./index-DbFfnNKv.js";import"./CartesianChart-SsO7rnnW.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Curve-X8KzKMe0.js";import"./types-DT1Bsrs-.js";import"./step-CL3-pED3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cawc8enT.js";import"./dataEntryStyles-D5rS-iYb.js";import"./Label-C1xJXven.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./activeStyles-B4k0x5_V.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./ErrorBarContext-D2mFETLZ.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./useEffectiveDataKey-CHdlngOR.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DI3vs-dP.js";import"./Rectangle-Cs7iQGD-.js";import"./util-Dxo8gN5i.js";import"./Sector-CXVHcLdF.js";const Xe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},Ye=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(K=(b=s.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,s as NoChartBrush,o as PanoramicBrush,Ye as __namedExportsOrder,Xe as default};
