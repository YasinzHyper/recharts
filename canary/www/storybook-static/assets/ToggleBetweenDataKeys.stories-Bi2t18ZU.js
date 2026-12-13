import{r as p,R as t}from"./iframe-V2kFFY6J.js";import{L as m}from"./LineChart-Cu5nYpKH.js";import{R as s}from"./zIndexSlice-C0pZPWvV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BxOle2aU.js";import{X as d}from"./XAxis-Dopdff5G.js";import{Y as y}from"./YAxis-Di_g4gIS.js";import{L as u}from"./Legend-BNOVAmLQ.js";import{L as h}from"./Line-BO2tW6Me.js";import{T as g}from"./Tooltip-DLHppYMV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DOxC-wDd.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CTsOTVr5.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./Layer-Cxat3rQz.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./Label-C1xJXven.js";import"./types-DT1Bsrs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Curve-X8KzKMe0.js";import"./step-CL3-pED3.js";import"./useAnimationId-Cawc8enT.js";import"./dataEntryStyles-D5rS-iYb.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./activeStyles-B4k0x5_V.js";import"./ErrorBarContext-D2mFETLZ.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./useEffectiveDataKey-CHdlngOR.js";import"./Cross-DI3vs-dP.js";import"./Rectangle-Cs7iQGD-.js";import"./util-Dxo8gN5i.js";import"./Sector-CXVHcLdF.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
