import{R as e}from"./iframe-BwxvmasO.js";import{R as a}from"./zIndexSlice-OeoehqgX.js";import{C as p}from"./ComposedChart-CFAnQ3wF.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DDU6BtQ3.js";import{X as f}from"./XAxis-BE3XbI2t.js";import{Y as l}from"./YAxis-DhmFSBg4.js";import{L as d}from"./Line-44SRnMgZ.js";import{R as h}from"./ReferenceLine-Co9uZ30r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./RechartsWrapper-5BbnX7px.js";import"./axisSelectors-BJvmYUuP.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./Layer-SKlGMdyM.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./Label-BW4W5TrR.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Cn28czqb.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Curve-CLQC80wR.js";import"./step-DcuUm-9v.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4wb4ruk.js";import"./ActivePoints-wocTXdS6.js";import"./Dot-BEz1I-rx.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./activeStyles-SH6DOaRh.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./useEffectiveDataKey-DHTNAmJD.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
