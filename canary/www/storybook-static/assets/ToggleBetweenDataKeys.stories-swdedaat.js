import{r as p,R as t}from"./iframe-odmyyXkA.js";import{L as n}from"./LineChart-Bb5XZJ_m.js";import{R as s}from"./zIndexSlice-BGa8c8vQ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bt03x5M3.js";import{X as d}from"./XAxis-D_LE9NXN.js";import{Y as y}from"./YAxis-DAncBXX1.js";import{L as u}from"./Legend-BFKSHIXZ.js";import{L as h}from"./Line-DCNk5b7S.js";import{T as g}from"./Tooltip-4ZDCGCV-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BY4MbHx5.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./Layer-D4HU0Mm8.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./Label-C8MMZqPe.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./useAnimationId-Cy7FBVNL.js";import"./dataEntryStyles-DVKBAOX2.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./activeStyles-g7XLZhTA.js";import"./ErrorBarContext-D8_s2xPV.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./Cross-DQqKSN54.js";import"./Rectangle-dI_cn6CZ.js";import"./util-Dxo8gN5i.js";import"./Sector-fQiwfjAc.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
