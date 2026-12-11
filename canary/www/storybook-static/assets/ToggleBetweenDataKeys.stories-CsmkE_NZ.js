import{r as p,R as t}from"./iframe-CdGwQrRE.js";import{L as m}from"./LineChart-DsslFywt.js";import{R as s}from"./zIndexSlice-Ca1ePqLw.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Lyb0yI6N.js";import{X as d}from"./XAxis-C1ZucXuj.js";import{Y as y}from"./YAxis-Bd_ag9Xg.js";import{L as u}from"./Legend-BY-jru1r.js";import{L as h}from"./Line-CZO-ekfI.js";import{T as g}from"./Tooltip-Bq_1pKC9.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CbZbt7bI.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BMhoa-G-.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./CartesianAxis-JxDySBQt.js";import"./tags-1ets24TJ.js";import"./Layer-DAHRQ5jH.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./Label--0-Uvekt.js";import"./types-Cs868-hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CW7RCxDE.js";import"./Curve-2Q7J2WuF.js";import"./step-Bfwt7zrO.js";import"./useAnimationId-SUcPX_E2.js";import"./dataEntryStyles-BNlTKdL7.js";import"./ActivePoints-BUq8P3J0.js";import"./Dot-BNfdT5U5.js";import"./activeStyles--n6g6ACz.js";import"./ErrorBarContext-D0rQB5jO.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./useEffectiveDataKey-CTulIY5O.js";import"./Cross-BRt_wtj2.js";import"./Rectangle-QOXHYj-S.js";import"./util-Dxo8gN5i.js";import"./Sector-BryoxC4O.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
