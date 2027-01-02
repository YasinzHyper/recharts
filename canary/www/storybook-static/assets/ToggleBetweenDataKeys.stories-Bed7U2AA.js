import{r as p,R as t}from"./iframe-I8fkpKbX.js";import{L as n}from"./LineChart-Bdexmh40.js";import{R as s}from"./zIndexSlice-C-u94gFA.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Cv2zx2uk.js";import{X as d}from"./XAxis-C6NimgqD.js";import{Y as y}from"./YAxis-CwQTXpeQ.js";import{L as u}from"./Legend-BpAX4txq.js";import{L as h}from"./Line-CtWbfPYn.js";import{T as g}from"./Tooltip-Bzd-VzoP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BqWECgna.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-3h8zR9uM.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./viewport-DChY-Rls.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./getTicks-CIQjGywX.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./Label-DUYWj7zP.js";import"./types-Cwxdyzja.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CZaC2HXz.js";import"./step-Tq5iFdjP.js";import"./useAnimationId-l3Ct9kSz.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./ActivePoints-XtVy_shv.js";import"./Dot-C_Ffnrp_.js";import"./activeStyles-D2q3LgWD.js";import"./ErrorBarContext-BLjNS19o.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./useIsDotOffScreen-CH2nWIZA.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./Cross-DrpVf9Jt.js";import"./Rectangle-vbTNFSJH.js";import"./util-Dxo8gN5i.js";import"./Sector-Cl5Vl3we.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
