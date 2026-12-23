import{r as p,R as t}from"./iframe-BADTjrO6.js";import{L as m}from"./LineChart-CUhLV0lY.js";import{R as s}from"./zIndexSlice-CPiOKq-N.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CSBlPQG9.js";import{X as d}from"./XAxis-Ug1Gu1Tv.js";import{Y as y}from"./YAxis-Bclia50e.js";import{L as u}from"./Legend-y_ZjyGiK.js";import{L as h}from"./Line-ng0SjHdB.js";import{T as g}from"./Tooltip-COsiPakY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CUxzR_sj.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CHkkIZOV.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./polarAxisSelectors-CkiknROv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./CartesianAxis-BF_ypdtr.js";import"./tags-1ets24TJ.js";import"./Layer-nlwBpTGL.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./Label-Doa3Qv7i.js";import"./types-wbeP-xPP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BsFJgbfv.js";import"./symbol-DtF1zCez.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-B9LHL5b-.js";import"./dataEntryStyles-Czv8DSI7.js";import"./Curve-D8RPEYbs.js";import"./step-G8-NEw4c.js";import"./useAnimationId-BTKXb1ri.js";import"./ActivePoints-LeSq6k1P.js";import"./Dot-BFO-TbN_.js";import"./activeStyles-B9yLvQHp.js";import"./ErrorBarContext-xX7-RXTH.js";import"./SetGraphicalItem-mSQI8vKo.js";import"./ActiveShapeUtils-dFdpjbvn.js";import"./useEffectiveDataKey-DcO0K8xH.js";import"./Cross-BEh_GSTv.js";import"./Rectangle-C9Lo8aMc.js";import"./util-Dxo8gN5i.js";import"./Sector-Cd7WbikE.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
