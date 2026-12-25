import{r as p,R as t}from"./iframe-BIHmtA2N.js";import{L as m}from"./LineChart-BjmiJDFf.js";import{R as s}from"./zIndexSlice-C0ES_mdy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C74lzh2k.js";import{X as d}from"./XAxis-CkbiAnCJ.js";import{Y as y}from"./YAxis-Cbgo2Ajj.js";import{L as u}from"./Legend-DRpko9ov.js";import{L as h}from"./Line-CUaRwU-M.js";import{T as g}from"./Tooltip-BRzTu2Fz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DHbSedXi.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DEMGcOml.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./polarAxisSelectors-DfOtQy29.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./Layer-BHn-6brr.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./Label-CUzYTQzY.js";import"./types-C2Obrqh6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-Bukf6Qov.js";import"./step-1QH01R3V.js";import"./useAnimationId-DLrVHNib.js";import"./dataEntryStyles-DRCJciFj.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./activeStyles-CD9JS1JT.js";import"./ErrorBarContext-CPJZs7x0.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./useEffectiveDataKey-DqVRdfS8.js";import"./Cross-3voSIByg.js";import"./Rectangle-B4kXMmAI.js";import"./util-Dxo8gN5i.js";import"./Sector-BN2llZSa.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};
