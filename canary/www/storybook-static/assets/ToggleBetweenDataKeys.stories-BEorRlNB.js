import{r as p,R as t}from"./iframe-BOWF0YJd.js";import{L as m}from"./LineChart-2wKK4FwJ.js";import{R as s}from"./zIndexSlice-y3g5f3kP.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bqi5wV_g.js";import{X as d}from"./XAxis-CBxXntdJ.js";import{Y as y}from"./YAxis-D7DkaRO6.js";import{L as u}from"./Legend-8xCmBt_u.js";import{L as h}from"./Line-igghPH96.js";import{T as g}from"./Tooltip-D9_6rg8W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-6OaautvT.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BgnBlLNO.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./polarAxisSelectors-BX4sx54e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./Label-tS2MBVpr.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-w2TJPALi.js";import"./symbol-bp7fGYh9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-CBX_XT7e.js";import"./dataEntryStyles-HikRwyqg.js";import"./Curve-tuA8FQs9.js";import"./step-Cdc-Nq6U.js";import"./useAnimationId-C9Ks0zT5.js";import"./ActivePoints-Ddpggc0-.js";import"./Dot-bLyAdmST.js";import"./activeStyles-DXXivFru.js";import"./ErrorBarContext-DkftwZ5q.js";import"./SetGraphicalItem-BuyJadcn.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./useEffectiveDataKey-H6PRqwre.js";import"./Cross-CsL1eSGT.js";import"./Rectangle-BjFXE91N.js";import"./util-Dxo8gN5i.js";import"./Sector-B1j23XbQ.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
