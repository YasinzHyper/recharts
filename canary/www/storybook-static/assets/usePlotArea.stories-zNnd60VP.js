import{R as t}from"./iframe-Dtstr-80.js";import{x as a}from"./RechartsWrapper-DJWez_sn.js";import{R as p}from"./zIndexSlice-6t19l3O7.js";import{C as n}from"./ComposedChart-COnLSSkc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CzLqr1zP.js";import{X as l}from"./XAxis-ePFflmOH.js";import{Y as h}from"./YAxis-DXAOv_pa.js";import{L as c}from"./Legend-DYp1hYlW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLzaOmTV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-LdBcHd7H.js";import"./redux-toolkit.esm-DcerfFMj.js";import"./index-ReaZJzKQ.js";import"./index-S0Dd73Vq.js";import"./polarAxisSelectors-B9T3PHfo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEZfrj28.js";import"./index-CIZ-IzIX.js";import"./renderedTicksSlice-hxLjCcbF.js";import"./index-BBCRquAF.js";import"./fillDefinitions-CwNTYEqD.js";import"./CartesianChart-V9VN35Tn.js";import"./chartDataContext-G9Yhb2yM.js";import"./CategoricalChart-gxg7tXFd.js";import"./getMaxDotSize-BhsVFSA4.js";import"./dataEntryStyles-b4iZ7St_.js";import"./Label-dLbq9oCo.js";import"./Text-Dr_RJQYI.js";import"./ZIndexLayer-C5c0Gd4n.js";import"./Layer-P5rBMK5b.js";import"./Curve-Cp5XXTh3.js";import"./types-D9WK_DAL.js";import"./step-Cj9h8vp9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-7mHISXLp.js";import"./ActivePoints-B2VDOnVH.js";import"./Dot-DGuJvu16.js";import"./Symbols-yNhzOiyp.js";import"./symbol-CekQlalB.js";import"./activeStyles-D-rfIvGW.js";import"./ErrorBarContext-DZnHff1Z.js";import"./SetGraphicalItem-DT7pWxSn.js";import"./ActiveShapeUtils-B09yLCHZ.js";import"./useEffectiveDataKey-BUJAcF4z.js";import"./CartesianAxis-DEUIQN9k.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
