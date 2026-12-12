import{R as t}from"./iframe-CcEePqSu.js";import{x as a}from"./RechartsWrapper-C2szdA75.js";import{R as p}from"./zIndexSlice-C_VyNKnN.js";import{C as n}from"./ComposedChart-CL8erpEq.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-D9EMeGmR.js";import{X as l}from"./XAxis-rRwyNQ8k.js";import{Y as h}from"./YAxis-CRh5SOhM.js";import{L as c}from"./Legend-agy-3HU5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-WKPhvu9q.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./getRadiusAndStrokeWidthFromDot-C6L9i0yP.js";import"./Layer-BigZplfN.js";import"./Curve-C2A1lTYK.js";import"./types-CgWUSjcX.js";import"./step-DEGkgwe2.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C_ZrBJD8.js";import"./dataEntryStyles-B5E4zvyw.js";import"./Label-BZlam6tx.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./ActivePoints-DbH3Rica.js";import"./Dot-DOSUnbT6.js";import"./activeStyles-BKTY356W.js";import"./Symbols-D3qmmJ5p.js";import"./symbol-DB4szznS.js";import"./ErrorBarContext-Bi8E75tF.js";import"./SetGraphicalItem-BdRXsTk4.js";import"./ActiveShapeUtils-BAZzAa_Y.js";import"./useEffectiveDataKey-DZ7371m0.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
